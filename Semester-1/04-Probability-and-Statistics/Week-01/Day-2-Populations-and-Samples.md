# Statistics Week 1, Day 2: Populations and Samples

**Type:** Lecture 2
**Time:** about 1 hour
**You need:** your Statistics notebook, a pencil, a die (or 6 small slips of paper numbered 1 to 6), a cup

---

## Yesterday, today, tomorrow

- **Yesterday:** what statistics is; data tables (cases and variables); categorical and numerical data, and their kinds.
- **Today:** **populations** and **samples**: why we often study only some of the cases, how to choose them **fairly**, and the many ways a sample can **lie**. Also: how to collect data with **surveys**, **observation** and **experiments**.
- **Tomorrow:** the data lab: Baba's flock book, a real data table, and your first fair sample.

## Our story: You only remember the big ones (Statistics, Chapter 2)

On Thursday, Sir Javed came back to Imran's question.

"Imran asked why I walked three hours to count seven people, instead of guessing. Today I'll tell you the other side. Most of the time, statisticians **don't** count everyone. We can't. Pakistan has more than two hundred million people. The census takes years of work, and thousands of people like me, and costs billions of rupees. We do it once every few years. In between, we **ask some people**, and use them to learn about all of them."

He drew a big circle on the board, and inside it, a small one.

"The big circle is everyone you want to know about. The **population**. The small circle is the people you actually ask. The **sample**. All of statistics is about one question: when can the small circle tell you the truth about the big one?"

He turned to the class. "Here's a story. Before an election, a newspaper wanted to know who would win. It took names from telephone books and lists of car owners, and posted questions to ten million people. More than two million answered. Two million! A huge sample. It said party A would win easily. Party B won easily. Why?"

Silence. Then Sana: "Sir, maybe only rich people had telephones?"

Sir Javed pointed at her with the marker. "Exactly that. It really happened, in America, nearly a hundred years ago. In those days, only richer families had telephones and cars, and richer families voted differently. Two million people, mostly from the wrong part of the big circle. The sample was **big**, but it was **biased**. A big biased sample is just a big mistake."

Zarak sat very still. He was thinking of Bibi, at the gate, with the washing.

*You only remember the big ones.*

Baba's memory was a sample, too. Forty years of lambs: the population. The lambs Baba remembered: the sample. And which lambs do you remember, after thirty years? The biggest. The strongest. The ones that won a prize, or fetched a good price at Eid. Not the small, ordinary ones. Bibi had been talking about **bias**, for forty years, without knowing the word.

He put up his hand. "Sir. If someone's memory only keeps the big ones, is that a biased sample?"

Sir Javed looked at him for a moment. "That," he said, "is one of the most important biased samples there is. Everybody has one. Including me."

> **Big question for you:** Our memories keep the surprising, the frightening and the wonderful, and quietly throw away the ordinary. So when you remember "things were better in the old days", or "people from that village are always rude", how much of it is the truth, and how much is the sample your memory chose? How could you check?

---

## Today's goals

1. Explain **population** and **sample**, **census** and **survey**, with examples.
2. Tell a **parameter** (about the population) from a **statistic** (about the sample).
3. Choose a **simple random sample**, and explain why random is fair.
4. Describe **systematic**, **stratified**, **cluster** and **convenience** sampling.
5. Spot **bias**: selection bias, non-response, leading questions, and memory.
6. Tell an **observational study** from an **experiment**.

---

## Part 1: Population and sample

The **population** **[N1]** is **every** case you want to know about.

The **sample** **[N2]** is the cases you **actually** collect data from: a part of the population.

| Question | Population | A possible sample |
|---|---|---|
| How tall are students at the University of Buner? | Every student at the university | 60 students from different departments |
| Is this year's wheat crop good in Buner? | Every wheat field in Buner | 25 fields in different villages |
| How heavy are this spring's lambs? | Every lamb born in the flock this spring | (Here we can weigh them all!) |
| Does Bibi's pot of daal have enough salt? | The whole pot | One spoonful |

That last one is the best example of all. Bibi doesn't drink the whole pot to check the salt. She **stirs** it, and tastes **one spoonful**. If she stirs well, one spoonful tells her about the whole pot. If she doesn't stir, the spoonful from the top might be very different from the bottom.

**Stirring** is what makes a sample fair. In statistics, we stir by choosing **at random**.

### Census or survey?

- A **census** **[N3]** collects data from **every** case in the population. (Pakistan's census; weighing every lamb.)
- A **sample survey** collects data from a **sample**.

| | Census | Sample survey |
|---|---|---|
| Accuracy | Exact (if done well) | Close, with some uncertainty |
| Cost and time | High | Much lower |
| When to use | Small population, or when every case matters | Large population; or when testing destroys the thing |

That last line matters. To test how long a matchstick burns, you have to burn it. If you tested every matchstick, you'd have none left to sell. So a match factory **must** use a sample.

### Parameters and statistics

- A number that describes the **population** is a **parameter** **[N4]**. (The average height of **all** students.) Usually we don't know it: that's why we're doing statistics.
- A number that describes the **sample** is a **statistic** **[N5]**. (The average height of the **60** students we measured.) We calculate it, and use it to **estimate** the parameter.

A memory trick: **P**opulation goes with **P**arameter; **S**ample goes with **S**tatistic.

> 💭 **Pause and think:** If you chose a different 60 students, would you get exactly the same average height? Probably not. So a statistic changes from sample to sample, but the parameter stays the same. In Week 13, we'll measure exactly how much a statistic wobbles. For now: why does it make sense that a bigger sample wobbles less?

---

## Part 2: Choosing a fair sample

### Simple random sampling

A **simple random sample** **[N6]** is chosen so that **every** case has the **same chance** of being chosen, and every **group** of cases has the same chance too. It's the statistician's version of stirring the pot.

**How to do it, by hand:**

1. Make a **list** of the whole population. (This list is called the **sampling frame**.)
2. Give every case a number.
3. Choose numbers at random: slips of paper in a cup, a die, or a random number generator (on a calculator, a spreadsheet, or later, Python).
4. The cases with those numbers are your sample.

### Worked example 1: choosing 3 lambs from 6

Baba wants to weigh 3 of the 6 lambs in the small pen, to check they're healthy, without catching all of them.

1. List them: 1 Gul, 2 Bahar, 3 Kala, 4 Spotty, 5 Little One, 6 Brownie.
2. Roll a die: **4**. Spotty is in the sample.
3. Roll again: **2**. Bahar.
4. Roll again: **4**. Already chosen: roll again. **6**. Brownie.

Sample: Spotty, Bahar, Brownie. Nobody chose them: the die did. So nobody's opinion ("that one looks healthy, let's weigh that one") can creep in.

### Why random?

Because **people are bad at choosing fairly**, even when they try. If Zarak picks "three typical lambs", he'll probably pick ones that are easy to catch: the tame ones, the slow ones, maybe the weaker ones. His sample would be biased without him meaning it to be. The die doesn't care which lambs are easy to catch.

### Other ways to sample

| Method | How | Example | Good for |
|---|---|---|---|
| **Systematic** | Choose every k-th case from a list, starting at a random one | Every 10th customer at Ustad Gul's tea stall, starting at the 3rd | Quick, when cases come in a line |
| **Stratified** **[N7]** | Split the population into groups (strata), and take a random sample from **each** | Sample 10 students from each department | Making sure every group is included |
| **Cluster** | Split into groups, choose some **whole groups** at random | Choose 5 villages at random, and survey **every** house in them | Saving travel when the population is spread out |
| **Convenience** | Take whoever is easiest to reach | Asking your friends | **Not** fair. Avoid it, or at least admit it. |

Sir Javed's census work used **clusters**: the country is split into small areas, and teams go to areas, not to scattered single houses. Otherwise he'd have walked three hours for **every** house.

---

## Part 3: How samples lie: bias

**Bias** **[N8]** is a mistake in the **method** that pushes the answer the **same wrong way** every time. Taking a bigger sample does **not** fix bias. (Remember the telephone poll: two million answers, still wrong.)

Here are the most common kinds. Learn to spot them: they're everywhere.

### 1. Selection bias: the wrong part of the circle

The sample doesn't represent the population, because of **how** it was chosen.

- The telephone poll (names from telephone books and car lists: only richer families had phones and cars).
- Asking about bus services, but only asking people **at the bus stop** (people who gave up on buses aren't there).
- Baba's memory (keeps the big lambs, loses the small ones). This is sometimes called **survivorship bias**: you only see the ones that "survived" in your memory.

### 2. Non-response bias: the people who don't answer

You choose fairly, but some people don't reply, and they're **different** from those who do. A survey about "how busy are you?" will be answered mostly by people who aren't too busy to answer.

### 3. Leading questions: the question pushes the answer

Compare:

- "Do you agree that the beautiful old walnut tree by the school should be protected?"
- "Should the walnut tree by the school be cut down to make room for a new classroom?"

The same tree. Very different answers. A fair question is short, clear and **neutral**: "Should the walnut tree by the school be kept or cut down?"

### 4. Response bias: people don't tell the truth

Ask people "How many hours a day do you study?" and many will say more than the truth. Ask "Do you always wash your hands before eating?" and almost everyone says yes. People answer the way that makes them look good, especially to someone they know.

### Worked example 2: spot the bias

A teacher wants to know if students at the college like the new canteen. She asks the first 30 students **in the canteen queue** at lunchtime: "Don't you think the new canteen is much better?"

1. **Selection bias:** students in the canteen queue are the ones who **use** the canteen. Students who hate it eat elsewhere, and aren't asked.
2. **Leading question:** "Don't you think... much better?" pushes towards "yes".
3. **Response bias:** a teacher is asking. Students may not want to criticise.
4. **Convenience sample:** "the first 30" is whoever is easiest.

**A better plan:** take the list of all students, choose 30 at random, and ask them (ideally on paper, without names): "How would you rate the new canteen? (very bad, bad, all right, good, very good)".

> 💭 **Pause and think:** A WhatsApp message says: "A survey of 5000 people shows 90% believe this herbal medicine cures diabetes." What questions would you ask before believing it? (Who was asked? How were they chosen? Who did the survey? What exactly was the question?)

---

## Part 4: Observation or experiment?

There are two main ways to collect data to answer "does A cause B?".

**Observational study** **[N9]**: you **watch** and record, without changing anything.

- Record which families have a water filter, and how often their children get sick.

**Experiment** **[N10]**: you **do** something to some cases (a **treatment**), and compare them with cases you **didn't** treat (the **control group**).

- Give a new feed to 20 randomly chosen lambs, the usual feed to 20 others, and compare their weights after a month.

### Why experiments are stronger

Suppose the families with water filters have healthier children. Did the filter **cause** it? Maybe. Or maybe families who can buy filters are also richer, with better food and doctors. In an observational study, you can't easily tell. The richer families are a **confounding** **[N11]** factor: something else that's mixed up with the thing you're studying.

In an experiment, you choose **at random** who gets the treatment. Then rich and poor, strong and weak, end up spread evenly across both groups, and the only systematic difference is the treatment itself. That's why medicines are tested with **randomised experiments** (often called **trials**).

### Worked example 3: Baba's new ram

Baba bought a new ram last year, and this spring's lambs seem bigger. Did the ram cause it?

- This is an **observational** comparison: Baba didn't randomly assign ewes to rams.
- **Confounding factors:** this spring had more rain, so better grass. The ewes were a year older. Baba changed the winter feed.
- **To be surer:** next year, split the ewes **at random** into two groups: one with the new ram, one with the old ram. Same grass, same feed, same year. Then compare the lambs. (Baba may not agree to this. Real statistics is full of such negotiations.)

---

## Summary (read twice)

- **Population:** every case you want to know about. **Sample:** the cases you actually study.
- **Census:** data from everyone. **Survey:** data from a sample. Use a sample when the population is big, or testing destroys the thing.
- **Parameter:** a number about the population (usually unknown). **Statistic:** a number about the sample (calculated).
- **Simple random sample:** every case has the same chance. It's the statistician's way of **stirring the pot**.
- **Other methods:** systematic, stratified (some from each group), cluster (whole groups), convenience (avoid).
- **Bias:** selection, non-response, leading questions, response bias, and **memory**. A bigger sample does **not** fix bias.
- **Observational study:** watch. **Experiment:** treat some cases, at random, and compare with a **control group**. Only experiments show cause well.

## Checklist: tick when done

- [ ] Can explain population, sample, census, parameter and statistic, with my own examples.
- [ ] Chose a random sample of 3 from 6 with a die (or slips in a cup).
- [ ] Can describe four sampling methods, and when to use each.
- [ ] Can name four kinds of bias, with an example of each.
- [ ] Can explain why "bigger sample" doesn't fix bias.
- [ ] Can explain why a randomised experiment is better than an observation for showing cause.
- [ ] Did the revision questions.

## Skill tip

**Ask the four questions.** Whenever you meet a statistic (on the news, on WhatsApp, in a shop), ask: (1) **Who** was asked or measured? (2) **How** were they chosen? (3) **What** exactly was the question? (4) **Who** collected the data, and do they want a particular answer? Most misleading numbers fail at least one of these.

## Study tip

**Taste the pot.** When you're stuck on whether a sample is fair, think of Bibi's daal. Is this sample a spoonful from a **well-stirred** pot? Or did someone only taste from the top, or only from the bit near the spoon? The picture will usually tell you the answer before the rules do.

---

## Revision questions

1. For each, name the population and suggest a sensible sample: (a) the average daily wage of labourers in Daggar bazaar (b) how many families in Buner have a smartphone (c) the quality of a factory's light bulbs.
2. Parameter or statistic? (a) 62% of the 200 students asked said they like Calculus. (b) The average age of all the people in Pakistan's last census. (c) The mean weight of 15 lambs weighed by Zarak.
3. Explain how to choose a simple random sample of 5 students from a class of 40.
4. Name the sampling method: (a) choose 3 of the 12 villages in a tehsil at random, and survey every house in them (b) take every 5th name on a list, starting from the 2nd (c) choose 10 boys and 10 girls at random (d) ask the first 20 people you meet.
5. Find the bias, and suggest a better question: "Wouldn't you agree that our hardworking teachers deserve a pay rise?"
6. A study finds that people who drink green tea live longer. Is this an observational study or an experiment? Give one possible confounding factor.
7. Why doesn't taking a bigger sample fix a biased sampling method? Use the telephone poll in your answer.

## Homework

1. **Spot it in the wild.** Find one number in a newspaper, on TV, or on WhatsApp that comes from a survey or a study. Write it down, and answer the four questions from the skill tip. Is it trustworthy?
2. **Design a fair survey.** You want to know how long students at your college spend travelling each day. Write: the population, how you'd choose a random sample of 30, and your exact question. Then write one **leading** version of the question, so you can see the difference.

---

## Connections: how today links to everything else

- **Yesterday:** data tables. Today: **which** rows go in the table.
- **ICT Week 11 onwards:** online surveys (Google Forms) make collecting data easy, but bias is just as easy online.
- **Programming:** in later weeks, `random.sample()` chooses a simple random sample for you.
- **Week 13 (this course):** how much a statistic wobbles from sample to sample, and how big a sample you need.
- **Week 14:** experiments and controls lead to **hypothesis testing**: deciding whether a difference is real or just chance.
- **Later, AI:** a machine learning model trained on a biased sample learns the bias. It's one of the biggest problems in AI today.

## End of Statistics, Chapter 2

That evening, at dinner, Zarak told Baba and Bibi about the telephone poll, and the walnut tree question, and the pot of daal.

Then, carefully, he told them about memory.

"So Bibi's right," said Baba, when he'd finished, not very pleased.

"Not exactly," said Zarak. "Bibi's right that your memory is a biased sample. But that doesn't mean the lambs **aren't** bigger. Maybe they are. A biased sample can still give the right answer, by luck. It just can't be **trusted** to."

Bibi put down her spoon. "So what can be trusted?"

"The book," said Zarak. "The book doesn't only remember the big ones. Baba wrote down every lamb. Small ones too. Ones that died. Everything."

Baba was quiet for a moment. Then, slowly, he started to smile.

"My father couldn't write," he said. "He remembered. I wrote." He looked at Bibi. "Forty years, you've been telling me I only remember the big ones. And all that time, I had the **whole pot** under the bed."

Bibi laughed, and shook her head, and passed him the daal.

---

## A word for you before you sleep

Today you learned something that most people never learn: how a sample can lie, even a big one, even an honest one. You'll never read a survey the same way again. You also learned why the people who built your country's schools and roads walked three hours up mountain paths to count seven people. Careful counting is a kind of respect: it says that every person, and every lamb, counts.

---

## Notes (hard words explained)

- **[N1] Population:** all the cases you want to know about.
- **[N2] Sample:** the part of the population you actually collect data from.
- **[N3] Census:** collecting data from every case in the population.
- **[N4] Parameter:** a number that describes a whole population, like the true average height of all students.
- **[N5] Statistic:** a number calculated from a sample, used to estimate a parameter.
- **[N6] Simple random sample:** a sample chosen so that every case, and every group of cases of that size, has the same chance of being chosen.
- **[N7] Stratified sample:** split the population into groups (strata, one group is a stratum), and take a random sample from each.
- **[N8] Bias:** a fault in the method that pushes results the same wrong way every time.
- **[N9] Observational study:** collecting data by watching, without changing anything.
- **[N10] Experiment:** giving a treatment to some cases (chosen at random) and comparing them with a control group that didn't get it.
- **[N11] Confounding factor:** something else, mixed up with what you're studying, that might be the real cause.
- **Sampling frame:** the list of the population you choose your sample from.
- **Tehsil:** a part of a district in Pakistan, made up of many villages.
