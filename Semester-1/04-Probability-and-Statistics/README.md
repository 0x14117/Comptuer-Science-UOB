# ST1213: Probability and Statistics

**Credit hours:** 3 (3 theory + 0 lab). *(Official, University of Buner.)*
**Length:** 16 weeks. 5 study days each week, **side by side** with ICT, Programming and Calculus (Week 1 of Statistics goes with Week 1 of the others).
**Level:** We start from the beginning. You need only counting, fractions and percentages, and Week 1 rebuilds those too.

> The course code and credit hours are official. The weekly plan below is **our own model plan**, based on the usual HEC topics for Probability and Statistics, because the university has not published a detailed outline online. If your teacher's order is different, follow your teacher, and use the week here that matches the topic. Show your teacher's outline to Afaq, and we'll match the weeks to it.

---

## A. What is this subject?

**Statistics** is the science of learning from **data**: numbers collected about the world. How many sheep, how heavy the lambs, how much rain, how many marks. Statistics turns a pile of numbers into an answer you can trust, and tells you **how much** you can trust it.

**Probability** is the mathematics of **chance**: what is likely, what is unlikely, and how likely. Will it rain tomorrow? If the vet's test says a sheep is sick, how sure can we be? If you toss a coin ten times, how surprising is eight heads?

The two belong together. Probability starts from the rules and predicts the data. Statistics starts from the data and works back to the rules.

### Why does a computer scientist need it?

- **Artificial intelligence and machine learning** are statistics, done by computers, on huge amounts of data. Every spam filter, every translation app, every recommendation ("people who bought this also bought...") is probability underneath.
- **Data science** is one of the biggest jobs in computing: collecting, cleaning, summarising and explaining data.
- **Algorithms:** many fast algorithms use randomness. Testing whether a program is really faster needs statistics.
- **Networks, security, games, simulation:** all use probability to model what might happen.

### How it connects to other subjects

- **ICT:** spreadsheets (Weeks 9 and 10) are statistics tools: SUM, AVERAGE, MEDIAN, charts.
- **Programming:** from Week 9 (lists), you'll compute statistics with your own Python functions. Later you'll simulate chance with `random`.
- **Calculus:** areas under curves become **probabilities** (Week 11 onwards). The best-fit line (Week 15) is a calculus minimum.
- **Later years:** Artificial Intelligence, Machine Learning, Data Science, Numerical Computing and research methods all build on this course.

### After this course you will be able to

1. Explain the difference between a **population** and a **sample**, and between kinds of data.
2. Organise data in **tables** and **charts**, and read charts critically.
3. Find and explain **averages** (mean, median, mode) and **spread** (range, quartiles, standard deviation).
4. Work out **probabilities** with the basic rules, tree diagrams, and counting.
5. Use **conditional probability** and **Bayes' theorem**, and explain why a test that is "99% accurate" can still be wrong most of the time.
6. Use **random variables**, the **binomial**, **Poisson** and **normal** distributions.
7. Explain **sampling** and the **central limit theorem**, and make a **confidence interval**.
8. Carry out a simple **hypothesis test**, and explain what a p-value does and doesn't mean.
9. Measure **correlation**, and fit and use a **regression line**.
10. Compute all of this with a calculator, a spreadsheet and small Python programs.

---

## B. What you need before starting

| Need | Do you have it? | If not |
|---|---|---|
| A **notebook** just for Statistics | | Any notebook. Squared paper helps for charts. |
| A **pencil**, eraser, **ruler** and coloured pencils | | Charts are drawn in pencil first. |
| A **calculator** (a scientific one if you can) | | The phone calculator works for the first weeks. |
| A **coin** and two **dice** (or a ludo set) | | For experiments with chance. Make a die from paper if you need to. |
| A **spreadsheet** (from ICT Week 9: Excel, LibreOffice Calc or Google Sheets) | | From Week 9. Paper tables before that. |
| Thonny (from Programming) | | From Week 9, for small statistics programs. |

---

## C. How each week works

| Day | What you do | Time |
|---|---|---|
| Day 1 | **Lecture 1:** new ideas, explained step by step, with worked examples | about 1 hour |
| Day 2 | **Lecture 2:** more ideas and worked examples | about 1 hour |
| Day 3 | **Data lab:** collect or use **real** data (the flock, the weather, the bazaar), and analyse it with paper, a spreadsheet or Python | about 1 hour |
| Day 4 | **Practice:** **20 graded problems**, from easy to hard, on your own | 1 to 1.5 hours |
| Day 5 | **Quiz and revision** | 1 hour |

Each week folder has **two** help files:

- `Hints.md`: small **hints** for the practice problems. Open this **first** when you're stuck.
- `Answers.md`: full **worked solutions**, with every step shown. Open it only **after** you've tried, used the hint, and tried again.

**Golden rule of this course: a number is not an answer until you say what it means.** "The mean is 34.2" is half an answer. "The lambs weighed 34.2 kg on average, about 3 kg more than ten years ago" is a whole one. Every worked example here ends with a sentence in words. Yours should too.

### Studying four subjects together

| Time | What |
|---|---|
| 15 min | Typing practice (keybr.com) |
| about 1 hour each | Today's ICT, Programming, Calculus and Statistics days |

That's a full day, like a real university timetable. If it's too much, do the two maths subjects in the morning, when your mind is fresh, and ICT and Programming in the afternoon.

---

## D. The 16-week plan

| Week | Topic | Data lab | Status |
|---|---|---|---|
| 1 | What is statistics? Data, variables, kinds of data, populations and samples, collecting data | The flock book | **Ready** |
| 2 | Organising data: frequency tables, bar charts, pie charts, histograms, stem-and-leaf | Pictures of the flock | **Ready** |
| 3 | Averages: mean, median, mode; grouped data; which average to use | Averages of the flock | **Ready** |
| 4 | Spread: range, quartiles, box plots, variance, standard deviation | The spread of the flock | **Ready** |
| 5 | Shape and position: skewness, outliers, percentiles, z-scores, describing a data set | How unusual is each lamb? | **Ready** |
| 6 | Probability: experiments, sample spaces, events, the basic rules | Chance in the flock | **Ready** |
| 7 | Counting and conditional probability: tree diagrams, independence, permutations, combinations | Trees and counting in the flock | **Ready** |
| 8 | **Midterm revision and midterm test** | Practice midterm and midterm | **Ready** |
| 9 | Bayes' theorem: tests, evidence and changing your mind | The vet's letter | **Ready** |
| 10 | Random variables, expected value, the binomial distribution | Twins in the flock | **Ready** |
| 11 | The Poisson distribution; continuous random variables | Wolves and waiting | **Ready** |
| 12 | The normal distribution | The egg basket | **Ready** |
| 13 | Sampling, the central limit theorem, confidence intervals | A thousand samples | **Ready** |
| 14 | Hypothesis testing | The hook scale | **Ready** |
| 15 | Correlation and regression | Eleven books | **Ready** |
| 16 | **Final revision and final test** | Practice final and final test | **Ready** |

---

## E. The story in this subject

Calculus follows Zarak in Madam Shazia's maths class, and on the hillside. **Statistics** follows him in the class of **Sir Javed**, who worked for years for the **Pakistan Bureau of Statistics**, counting houses and people in the mountains for the census, before he came to teach. Its chapters are numbered separately: **Statistics, Chapter 1**, **Chapter 2**, and so on.

The story has two big questions, both from Baba's flock:

1. **Are Baba's lambs bigger than they used to be?** Baba says they are. Bibi says he only remembers the big ones. Baba's old flock book, kept in the tin trunk for forty years, has the answer somewhere in it, if Zarak can learn to read it.
2. **When the vet's test says a sheep is sick, should Baba believe it?** A test that is "nearly always right" turns out to be much harder to trust than anyone expects.

---

## F. Marks plan (our practice plan, not official)

| Part | Marks |
|---|---|
| Weekly quizzes (best 12 of 14) | 20 |
| Practice problems and data labs | 20 |
| Midterm test (Week 8) | 25 |
| Final test (Week 16) | 35 |
| **Total** | **100** |

---

## G. Books and free resources

You do **not** need to buy a book. These are free and excellent:

| Resource | What it is |
|---|---|
| **Khan Academy** (khanacademy.org): Statistics and Probability | Short videos and practice, from the very beginning |
| **OpenStax Introductory Statistics** (openstax.org) | A complete, free university statistics textbook |
| **Seeing Theory** (seeing-theory.brown.edu) | Beautiful interactive pictures of probability and statistics |
| **StatQuest with Josh Starmer** (YouTube) | Clear, friendly short videos on every topic in this course |
| **Pakistan Bureau of Statistics** (pbs.gov.pk) | Real data about Pakistan: census, prices, crops, livestock |

If your university library has **"Introduction to Statistical Theory" by Sher Muhammad Chaudhry**, it is used in many Pakistani universities and follows a similar order to this course.

---

## H. My progress

Tick each week when you finish its Day 5:

- [ ] Week 1
- [ ] Week 2
- [ ] Week 3
- [ ] Week 4
- [ ] Week 5
- [ ] Week 6
- [ ] Week 7
- [ ] Week 8 (midterm)
- [ ] Week 9
- [ ] Week 10
- [ ] Week 11
- [ ] Week 12
- [ ] Week 13
- [ ] Week 14
- [ ] Week 15
- [ ] Week 16 (final)
