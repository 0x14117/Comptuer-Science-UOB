# ICT Week 12, Day 4: Practice Day: Connecting Shahid's Shop

**Type:** Practice and homework (on your own)
**Time:** about 1 hour 30 minutes
**You need:** Excel or Calc, a computer with internet, paper and pencil, notebook

---

## Hello, friend

Shahid, the young mobile seller with a brother in Dubai, wants proper internet in his shop. Today you are his adviser. You'll **draw** his network, **compare** internet packages in a spreadsheet (yes, Weeks 9 and 10 again!), do some **speed maths**, and **fact-check** some things people in the bazaar believe about the internet. All on your own.

## Yesterday, today, tomorrow

- **Days 1 to 3:** networks, devices, packets, bandwidth, IP, DNS, the web, searching, real commands.
- **Today:** Shahid's shop network, on your own.
- **Tomorrow:** Week 12 quiz.

## Our story: Shahid's choice (Chapter 59)

Shahid came to Uncle's shop with four leaflets from four internet companies. Each one had big numbers, smiling faces, and the words "FASTEST!" and "BEST!"

"They all say they're the best," Shahid said. "One is cheap every month, but the device costs a lot. One is fast, but expensive. One says 'up to 10 Mbps'. What does 'up to' mean?"

"It means 'never more than 10, and often less'," Uncle said, laughing.

Zarak spread the leaflets on the counter. "Shahid bhai, let's not choose with our eyes. Let's put them in a sheet."

> **Big question for you:** All four companies said "BEST". Advertisements are made to make us **feel** something, not to help us **compare**. When you buy something important (a phone, a course, a plan), how do you separate what is **true** from what is only **attractive**? Is it wrong for companies to advertise like this, or is it our job to be careful?

---

## Step 0: Typing warm-up (20 minutes)

**keybr.com** 10 minutes + next **typing.com** lesson 10 minutes. Speed in [PROGRESS.md](../../../PROGRESS.md).

---

## Project 1: Draw Shahid's network (15 minutes)

Shahid's shop has:

- an internet line coming in from the street (fibre);
- **one laptop** at the counter, where he keeps his sales sheet;
- **one printer** for receipts, connected with a cable;
- **two phones** for his two helpers;
- **customers' phones**, which he wants to give Wi-Fi to (but **not** access to his laptop or printer);
- a **CCTV camera** connected with a cable.

On paper, draw his network:

1. A **cloud** labelled "Internet" at the top.
2. The **router** (with modem and Wi-Fi inside) under it, connected to the cloud by the **fibre** line.
3. Every device, connected to the router with **solid lines** (cables) or **dashed lines** (Wi-Fi).
4. Next to each device, write a possible **private IP** in the `192.168.1.x` range. (The router is usually `.1`.)
5. Draw a separate box called **"Guest Wi-Fi"** for the customers. Write one sentence: why should customers be on a separate network from Shahid's laptop?

Then answer: **how many** devices will use the network at the same time on a busy day? (Count the customers too: maybe 5.)

---

## Project 2: Compare the packages (30 minutes)

These are the four leaflets (the companies are not real, but the kinds of deals are):

| Package | Type | Speed (Mbps) | Monthly (Rs) | One-time cost (Rs) |
|---|---|---|---|---|
| A | Fibre | 15 | 2500 | 3000 (installation) |
| B | Fibre | 30 | 3800 | 2000 (installation) |
| C | 4G device | 10 ("up to") | 1800 | 6000 (device) |
| D | DSL (phone line) | 8 | 1600 | 1000 (installation) |

New workbook → `ICT\Week-12\shahid-internet.xlsx`. Type the table (row 3 headers, rows 4–7 data). Then add these columns, **writing the formulas yourself**:

| Column | Meaning |
|---|---|
| **F** First-year cost | 12 months + the one-time cost |
| **G** Cost per Mbps | monthly cost ÷ speed (how much he pays for each Mbps) |
| **H** 2 GB download (minutes) | time to download a 2 GB (= 2,000 MB) phone update: MB × 8 ÷ Mbps ÷ 60 |
| **I** Rating | IF speed is **15 or more** → `Good for video`, otherwise `Basic` |

Format: money as Rs with commas; G and H with 1 decimal.

### Check yourself

- **F4** (A) = 33,000. **F7** (D) = 20,200.
- **G5** (B) = 126.7 (the cheapest per Mbps!).
- **H5** (B) = 8.9 minutes. **H7** (D) = 33.3 minutes.
- Rating: A and B are `Good for video`; C and D are `Basic`.

### Charts and sorting

1. **Sort** by First-year cost, smallest first.
2. Make a **column chart** of Package and First-year cost. Title: an **action title** (Week 11!).
3. Make a second column chart of Package and **2 GB download time**.

### Your advice

Shahid's needs:

- He sells phones, so he often downloads **big updates** for customers' phones (several per day).
- His brother in Dubai wants to **video call** him and see his sales sheet.
- His budget: **up to Rs 4,000** a month.

Write a short **recommendation** (5 to 6 lines) in your notebook: which package, and **why**, using numbers from your sheet. Mention one **risk** (for example, "up to" speeds, or what happens if the fibre is cut).

> 💭 **Pause and think:** The cheapest package (D) has the most expensive cost per Mbps. The most expensive package (B) is the cheapest per Mbps. "Cheap" and "good value" are not the same thing. Where else in life is the cheapest choice not the best value? (Shoes? Food? Your time?)

---

## Project 3: Fact-check the bazaar (15 minutes)

People in the bazaar say these things. For each one, write **true**, **false** or **partly true**, and a one-line explanation. Use what you learned this week, and **search** if you need to (with a trusted source).

1. "The internet and the web are the same thing."
2. "Wi-Fi is always faster than a cable."
3. "If a website has a padlock, it is safe and honest."
4. "My internet is 8 Mbps, so I can download an 8 MB file in 1 second."
5. "The internet comes to Pakistan from satellites in space."
6. "Restarting the router can fix a slow internet connection."
7. "If I turn off Wi-Fi and use mobile data, my public IP address changes."
8. "Google owns the internet."

---

## Exercises

Check with [Answers.md](Answers.md) after trying.

### Level 1: Remember

1. What does LAN stand for? WAN?
2. Name the device that connects your home network to the internet.
3. What is the unit of internet speed?
4. What does DNS do, in one sentence?
5. Which command shows your IP address in Windows?

### Level 2: Understand

6. Why is a 3 MB photo sent as many packets, not one big piece?
7. Why can millions of homes all use `192.168.1.5` without problems?
8. Explain the difference between **download** speed, **upload** speed and **ping**.
9. What does HTTPS protect you from? What does it **not** protect you from?
10. Why does `ping 192.168.1.1` usually take less time than `ping google.com`?

### Level 3: Apply

11. Your internet is **20 Mbps**. How long, in seconds, to download a **50 MB** file? Show working.
12. Read this URL and label its parts: `https://www.hec.gov.pk/english/services/students/Pages/default.aspx`. What kind of organisation is it? Which country?
13. Write search operators to find: (a) the exact phrase **computer science scholarship**, (b) only on `.gov.pk` sites, (c) only PDF files.

### Level 4: Think

14. Before the internet, how did a family in Buner send news to a son working in Dubai? How long did it take? What did the internet change, and is anything **lost** in the change?
15. Shahid wants to give free Wi-Fi to customers so they stay longer in his shop. What are **two good things** and **two risks** about this idea?

---

## Checklist: tick when done

- [ ] 20 minutes typing; speed in PROGRESS.md.
- [ ] Shahid's network drawn: router, devices, cables and Wi-Fi, IPs, guest Wi-Fi.
- [ ] `shahid-internet.xlsx`: 4 formula columns, all checks match, sorted, 2 charts.
- [ ] A written recommendation with numbers and one risk.
- [ ] 8 bazaar claims fact-checked.
- [ ] Exercises 1 to 15.
- [ ] Checked answers; mistakes in my mistake diary.

## Skill tip

**Read "up to" as "at most".** Internet, phone and data plans often say "up to 10 Mbps". Real speed is usually **less**, especially in the evening when everyone is online. Before choosing a plan, ask a neighbour who uses it to run a speed test (fast.com) for you. Real data beats advertisements.

## Study tip

**Connect new topics to old ones.** This week used bits and bytes (Week 4), hex (Week 5), file paths (Week 3), spreadsheets (Weeks 9–10) and action titles (Week 11). Each time you notice a connection, write it in the margin of your notes. Connected knowledge stays; separate facts fall away.

---

## Connections: how today links to everything else

- **Weeks 9–10:** formulas, IF, sorting and charts for a real decision.
- **Week 11:** action titles on your charts; a clear recommendation.
- **Week 13 (next):** email and the **cloud**: how Shahid's brother can actually see the sheet from Dubai.
- **Week 14:** why a guest Wi-Fi and strong Wi-Fi passwords matter.
- **Computer Networks (Year 3):** you'll design real networks like Shahid's, with subnets and security.

## End of Chapter 59

Zarak turned the laptop toward Shahid and showed the two charts.

"Package D is cheapest each month, bhai. But look: your phone updates would take more than half an hour each. Package B costs more, but it's the best value for every Mbps, and the downloads are almost four times faster. It's under your 4,000. And it's good enough for video calls with your brother."

Shahid studied the numbers. "And the risk?"

"If the fibre cable in the street is cut, you have nothing. So keep your phone's mobile data as a backup."

Shahid laughed and shook Zarak's hand. "My brother is an engineer in Dubai. When I tell him a boy from Buner made me a cost-per-Mbps chart, he won't believe me."

"Then show him," Zarak said. "Next week, I'll learn how to put the sheet where he can see it."

---

## A word for you

Today you used everything at once: networks, speeds, spreadsheets, charts, and honest advice. That's what real work looks like: not one subject, but many, joined together to help a real person decide. You're becoming the kind of person others trust with their decisions. Keep earning that trust.

---

## Notes (hard words explained)

No new hard words today. Check that all the words from Days 1 to 3 are in your word book.
