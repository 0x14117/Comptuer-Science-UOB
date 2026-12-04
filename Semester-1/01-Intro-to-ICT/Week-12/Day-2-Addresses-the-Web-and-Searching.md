# ICT Week 12, Day 2: Addresses, the Web, and Searching Well

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer with internet and a browser (Chrome, Edge or Firefox), notebook

---

## Welcome back

Yesterday you learned how messages travel: towers, cables, routers and packets. But how does a packet know **where** to go? Today: the **addresses** of the internet, the **phonebook** that turns names into addresses, the difference between the **internet** and the **web**, and the most useful everyday skill of all: **searching** well, and knowing what to trust.

## Yesterday, today, tomorrow

- **Yesterday:** networks, LAN/WAN, router/switch/modem, wired/wireless, packets, bandwidth.
- **Today:** **IP addresses**, **DNS**, **URLs**, **HTTP/HTTPS**, browsers, **search skills**, checking sources.
- **Tomorrow:** Lab 12: find your own IP address, test your connection, and the search challenges.

## Our story: Every house has an address (Chapter 57)

The next evening, Zarak climbed the hill again. The technician was there, as promised.

"Show me your phone," he said. He opened the settings, tapped a few times, and pointed at a line of numbers: `192.168.1.5`.

"This is your phone's address in your home network. Four numbers with dots."

"Like a house number?"

"Exactly. And your router has another address, its address on the **internet**. That one is like the address of your whole village. When a packet comes from Dubai, it first finds the village, your router. Then your router finds the house, your phone."

Zarak thought. "But I never type numbers. I type 'google.com'."

The technician smiled. "Right. Because people are good at names, and computers are good at numbers. So somewhere, there is a big **phonebook** that changes names into numbers. Every time you type a name, your phone quickly asks the phonebook first."

> **Big question for you:** People remember names; computers need numbers. In your own life, how many numbers do you know by heart? Phone numbers, your roll number, your CNIC? Before mobile phones, people remembered dozens of phone numbers. Now the phone remembers for us. When a machine remembers for us, do we lose something? Or does it free our minds for more important things?

---

## Today's goals

1. Explain what an **IP address** is, and **public** vs **private** addresses.
2. Explain how **DNS** turns names into IP addresses.
3. Name the parts of a **URL**, and the difference between **HTTP** and **HTTPS**.
4. Explain the difference between the **internet** and the **web**.
5. Search well with **search operators**, and check if a source can be **trusted**.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**, then 3 minutes typing web addresses carefully: `www.example.com`, `https://en.wikipedia.org`, `192.168.1.1`, `site:edu.pk`. One wrong dot and you go somewhere else!

---

## Part 1: IP addresses

Every device on a network needs a unique **IP address** **[N1]** (IP = Internet Protocol). Without it, packets can't find it.

### IPv4: four numbers

The most common kind looks like this:

```
192.168.1.5
```

Four numbers, separated by dots. Each number is from **0 to 255**.

**Why 0 to 255?** Because each number is **1 byte = 8 bits**, and 8 bits can make 2⁸ = **256** patterns (Week 4!). So an IPv4 address is 4 bytes = **32 bits**. That allows 2³² = about **4.3 billion** addresses.

That sounded like a lot in the 1980s. But today there are more phones, computers and devices than that! So we have two solutions:

### Solution 1: private and public addresses

| Kind | Where | Example | Unique? |
|---|---|---|---|
| **Private** **[N2]** | inside your home or office LAN | `192.168.1.5`, `10.0.0.7` | only inside your LAN. Millions of homes use the same `192.168.1.x` numbers! |
| **Public** | on the internet, given by your internet company to your router | (a number like `39.x.x.x` or `111.x.x.x`) | unique in the whole world |

All the devices in your house **share** one public address: the router's. The router remembers which inside device asked for what, and sends the answers to the right one. (Like the village post office: one address for the village, and the postman knows each house.)

### Solution 2: IPv6

The newer **IPv6** uses **128 bits** instead of 32, written in **hexadecimal** (Week 5!):

```
2001:0db8:0000:0000:0000:0000:0000:0001
```

That's enough addresses for every grain of sand on Earth, many times over. Slowly, the world is moving to IPv6.

---

## Part 2: DNS: the internet's phonebook

You type `www.google.com`. But routers only understand IP addresses. So, first:

1. Your computer asks a **DNS server** **[N3]**: "What is the IP address of www.google.com?"
2. The DNS server answers with a number (for example, something like `142.250.x.x`).
3. Your computer then sends packets to that number.

This happens in a few **milliseconds**, every time you visit a website. **DNS** = Domain Name System.

**Domain names** **[N4]** are read from the **right** to the left, from big to small:

```
www . uob . edu . pk
 │     │     │    └── country: Pakistan (.pk)
 │     │     └─────── type: education
 │     └───────────── the organisation's name
 └─────────────────── a computer (or service) at that organisation
```

Common endings: `.com` (companies), `.org` (organisations), `.edu` (education), `.gov` (government), `.pk` (Pakistan), `.ae` (UAE), `.uk` (United Kingdom). `.edu.pk` and `.gov.pk` are meant only for Pakistani educational and government bodies, and need papers to register, so they are usually more trustworthy than a random `.com`.

(The example `uob.edu.pk` above shows the **shape** of a domain name. Search to find your university's real website address.)

---

## Part 3: The web, URLs and HTTPS

### Internet vs web

People use these words as if they mean the same thing. They don't.

| | **The internet** | **The World Wide Web** **[N5]** |
|---|---|---|
| What it is | the **network**: cables, routers, addresses | a **service** that runs on the internet: web pages connected by links |
| Picture | the **roads** | the **shops** along the roads |
| Other services on it | | email, WhatsApp, video calls, online games, file sharing... |

The web was invented in **1989** by **Tim Berners-Lee**, who wanted scientists to share documents easily. He gave it away for free.

### A URL

A **URL** **[N6]** is the full address of one web page:

```
https://www.example.com/courses/ict/week-12.html
└─┬──┘   └──────┬──────┘└───────────┬──────────┘
protocol     domain              path (folders and file)
```

The **path** looks like the file paths you learned in **Week 3**: folders separated by `/`. Because a website **is** files on a computer somewhere!

### HTTP and HTTPS

**HTTP** is the protocol browsers and web servers use to talk. **HTTPS** is the **secure** version: everything is **encrypted** **[N7]**, scrambled so that nobody in between (on the Wi-Fi, at the internet company) can read it.

- Look for **https://** and the **padlock** 🔒 (or "settings" icon) in the address bar.
- **Never** type a password or bank details on a page without HTTPS.
- But careful: HTTPS means the **connection** is private. It does **not** mean the website is honest. A fake website can have a padlock too. (More in Week 14.)

### Browsers and servers

- A **browser** (Chrome, Edge, Firefox, Safari) is the program on **your** computer that asks for web pages and shows them. It's a **client** **[N8]**.
- A **web server** is a computer somewhere that **stores** the website and **sends** pages when asked.
- **A search engine** (Google, Bing, DuckDuckGo) is a website that helps you **find** other websites. Google is not the internet. Chrome is not Google. Three different things!

---

## Part 4: Searching well

Most people type a few words and click the first result. You can do much better.

### Search operators

**Search operators** **[N9]** are special symbols that tell the search engine exactly what you want. Try each one in Google now:

| Operator | What it does | Try this |
|---|---|---|
| `"..."` | exact phrase | `"University of Buner"` |
| `-` | remove a word | `python -snake` |
| `site:` | search only one website or kind of site | `computer science site:edu.pk` |
| `filetype:` | find a kind of file | `ICT notes filetype:pdf` |
| `OR` | either word | `laptop OR computer price Peshawar` |
| `define:` | a definition | `define:bandwidth` |

### Good search habits

1. **Use keywords, not sentences.** `Buner population 2023 census` beats "how many people are living in Buner these days please tell me".
2. **Look past the first result.** The first results are sometimes **ads** (marked "Sponsored").
3. **Change your words** if the results are bad. Try a synonym.
4. **Search in English** for technical topics; there is much more material.

### Can I trust it?

Anyone can put anything on the web. Before you believe something, ask **5 questions**:

| Question | Look for |
|---|---|
| **Who** wrote it? | a real person or organisation with a name; experts; `.edu.pk`, `.gov.pk` |
| **When**? | a date. Old information about technology is often wrong now. |
| **Why**? | to inform, or to **sell**, or to make you angry so you share it? |
| **Where** is the evidence? | sources, links, numbers you can check |
| **Do others agree?** | check **2 or 3 other** good sources |

> 💭 **Pause and think:** On WhatsApp, a message says "Forward this to 10 people or bad luck will come!" Or "Drinking hot water kills the virus!" Who wrote it? When? Why? Where's the evidence? Most forwarded messages fail all five questions in seconds. What would happen if everyone asked these questions before forwarding?

---

## Summary (read twice)

- An **IP address** is a device's address. IPv4: 4 numbers 0–255 (4 bytes, 32 bits). IPv6: 128 bits, in hex.
- **Private** addresses (192.168.x.x) inside your home; one **public** address for the whole home, on the router.
- **DNS** changes names (google.com) into IP addresses. Domains are read right to left.
- The **internet** is the roads; the **web** is the shops. Email and WhatsApp use the internet but aren't the web.
- **URL** = protocol + domain + path. **HTTPS** + padlock = encrypted connection, not a guarantee of honesty.
- Search with `"..."`, `-`, `site:`, `filetype:`, `OR`. Check every source: **who, when, why, evidence, others agree?**

---

## Checklist: tick when done

- [ ] 15 minutes typing, including web addresses.
- [ ] Explained why each IPv4 number is 0–255, using bits.
- [ ] Explained private vs public with the village post office picture.
- [ ] Explained DNS as a phonebook; read 2 domain names from right to left.
- [ ] Labelled the 3 parts of a URL.
- [ ] Found the padlock on a website; explained what HTTPS does and doesn't promise.
- [ ] Tried all 6 search operators.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Ctrl + L** jumps to the address bar in any browser. Type, press Enter. **Ctrl + T** opens a new tab, **Ctrl + W** closes it, **Ctrl + Shift + T** brings back a tab you closed by mistake. These four save you hundreds of clicks a week.

## Study tip

**Save good sources.** When you find a really good website for a subject (clear, correct, from a trusted source), **bookmark** it (Ctrl + D) in a folder for that subject. Over 4 years, you'll build your own library of the best places to learn.

---

## Revision questions

1. Why can't an IPv4 number be 300?
2. What is the difference between a private and a public IP address?
3. What does DNS do? Why do we need it?
4. Name the 3 parts of this URL: `https://www.example.org/news/today.html`.
5. What is the difference between the internet and the web? Give one internet service that is **not** the web.
6. Write a search to find **PDF** files about **binary numbers** only on **.edu.pk** websites.

## Homework

1. Find your university's real website. Write its full URL. Read the domain from right to left. Does it use HTTPS?
2. Find one claim on social media or WhatsApp this week. Check it with the 5 questions and at least 2 other sources. Was it true, false or partly true? Write 4 lines.

---

## Connections: how today links to everything else

- **Week 3:** a URL's path is like a file path, with `/` instead of `\`.
- **Week 4:** 8 bits = 256 values, so each IPv4 number is 0–255.
- **Week 5:** IPv6 is written in hexadecimal.
- **Tomorrow:** Lab 12: find **your** IP addresses with real commands, and search challenges.
- **Week 14:** HTTPS, fake websites and phishing.
- **Computer Networks (Year 3):** IP, DNS and HTTP in depth. **Web Engineering:** you'll build websites and web servers yourself.

## End of Chapter 57

On the way down, Zarak tried it. He typed `define:DNS` into his phone. Then `"Buner" site:gov.pk`. Then `binary numbers filetype:pdf`. Each time, the right thing appeared in seconds.

At home, Baba was listening to the radio. A man was saying that a famous actor had died. Bibi gasped.

Zarak searched. Three news websites from yesterday said the actor had won an award. None said he had died.

"Bibi, I think the radio man is wrong. Or someone told him wrong."

The next morning, the radio said sorry: it had been a false rumour.

Baba looked at Zarak's phone with new respect. "So that little box can also tell what is true?"

"No, Baba," Zarak said. "It shows a lot of things, true and false. **We** have to check. The box doesn't know the difference."

---

## A word for you before you sleep

Today you learned the addresses of the internet and how to find things in it. But the most important lesson was the last one: anyone can write anything, and a good mind asks "who, when, why, where's the proof?" In a world full of information, a person who can tell true from false is precious. Be that person.

---

## Notes (hard words explained)

- **[N1] IP address:** a number that identifies a device on a network, so data can be sent to it. IP = Internet Protocol.
- **[N2] Private IP address:** an address used only inside a home or office network (like 192.168.1.5). It is not seen directly on the internet.
- **[N3] DNS server:** a computer that answers questions like "what is the IP address of this name?". DNS = Domain Name System.
- **[N4] Domain name:** the name of a website, like example.com, used instead of its IP address.
- **[N5] World Wide Web:** a service on the internet made of web pages connected by links, opened with a browser.
- **[N6] URL:** the full address of one web page or file, like https://www.example.com/page.html. URL = Uniform Resource Locator.
- **[N7] Encrypted:** scrambled with a secret code, so only the right receiver can read it.
- **[N8] Client:** a program or device that asks for a service (like a browser asking for a web page). The **server** provides it.
- **[N9] Search operator:** a special word or symbol (like quotes or site:) that makes a search more exact.
