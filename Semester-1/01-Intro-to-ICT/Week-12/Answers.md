# ICT Week 12: Answers

> **Stop!** Only read this after you have tried every question yourself.

---

## Day 3: Lab 12 search challenges

Your exact searches may be different. That's fine if they used the operator and found a trusted source.

1. Search: `"The best way to predict the future is to invent it"`. Answer: **Alan Kay**, a computer scientist (1971).
2. Search: `.np domain country` or `define:.np`. Answer: `.np` = **Nepal**; `.ae` = **United Arab Emirates**.
3. Search: `define:latency`. Answer (own words): the **delay**: how long data takes to travel from one place to another. Ping measures it in milliseconds.
4. Search: `Pakistan Telecommunication Authority site:gov.pk`. Answer: **pta.gov.pk** (https://www.pta.gov.pk).
5. Search: `OSI model filetype:pdf site:edu`. Answer: any PDF from a university site (check it ends in `.edu` or `.edu.pk`).
6. Search: `Buner District site:en.wikipedia.org`. Answer: the headquarters is **Daggar**.
7. Search: `python -snake` (or `python -snake -reptile`, or `python programming`). Any search that removes the snake results.
8. Search: e.g. `used laptop OR computer price Peshawar`. Any real example with the website and the date. (Prices change; the date matters.)
9. Search: `vice chancellor site:` followed by your university's domain. Answer: whoever the university's **own website** says, with the **date** you checked. The date matters because the person in this job changes over time, and old pages may still show the previous name.
10. **False.** The Great Wall is very long but narrow (a few metres wide), and about the same colour as the land around it. Trusted sources: **NASA**, encyclopaedias (Britannica), science magazines, and astronauts' own reports. Even from low orbit it is very hard to see without help, and from the Moon it is impossible.

## Day 3: Lab questions

1. **Private IP:** your device's address inside your LAN (like 192.168.1.7), given by your router. **Public IP:** your router's address on the internet, shared by all devices in your home, given by your internet company. **MAC address:** a permanent hardware address of your network card, set by the maker.
2. The router is metres away and is the first stop. A far server is thousands of kilometres away, and the packet passes through many routers, each adding a little time.
3. Each line is one **router** (hop) on the path, with the time to reach it. Hop 1 is your **default gateway** (your own router), because every packet leaving your LAN goes there first.
4. On mobile data, your phone is connected through the **mobile company's** network, not your home router, so it uses a different public IP.
5. Your own answer.

---

## Day 4: Project 1 (example)

Example IPs: router `192.168.1.1`, laptop `192.168.1.10` (cable), printer `192.168.1.11` (cable), CCTV `192.168.1.12` (cable), helper phones `192.168.1.20` and `.21` (Wi-Fi). Guest Wi-Fi on a separate network, for example `192.168.2.x`.

**Why a separate guest Wi-Fi?** So customers can use the internet but **can't reach** Shahid's laptop (with his sales sheet), his printer or his camera. Someone with bad intentions, or a phone with a virus, stays on the "guest" side.

Busy day: laptop + printer + CCTV + 2 helper phones + about 5 customers = about **10 devices**.

## Day 4: Project 2

| Package | First-year cost | Cost per Mbps | 2 GB download (min) | Rating |
|---|---|---|---|---|
| A | 33,000 | 166.7 | 17.8 | Good for video |
| B | 47,600 | **126.7** | **8.9** | Good for video |
| C | 27,600 | 180.0 | 26.7 | Basic |
| D | 20,200 | 200.0 | 33.3 | Basic |

Formulas (row 4): `F4 =D4*12+E4`, `G4 =D4/C4`, `H4 =2000*8/C4/60`, `I4 =IF(C4>=15,"Good for video","Basic")`.

Sorted by first-year cost: D, C, A, B.

**Recommendation (example):** Package **B**. It is Rs 3,800 a month, within the Rs 4,000 budget. It has the lowest cost per Mbps (126.7) and downloads a 2 GB update in about 9 minutes, almost 4 times faster than D, which matters because Shahid downloads several updates a day. 30 Mbps is good for video calls with his brother. **Risk:** if the fibre in the street is cut, there is no internet; keep mobile data as a backup. (Package A is a good second choice if money is tight.)

## Day 4: Project 3

1. **False.** The internet is the network; the web is one service on it (email, WhatsApp are others).
2. **False.** A cable is usually faster and more stable. Wi-Fi gives freedom, not speed.
3. **False / partly true.** The padlock means the **connection** is encrypted. It does not prove the website is honest; fake sites can have one too.
4. **False.** 8 MB = 64 megabits. At 8 Mbps it takes about **8 seconds**. (Bits vs bytes!)
5. **Mostly false.** Most international internet traffic reaches Pakistan through **undersea fibre cables** that land in Karachi. Satellites are used in some places, but they carry a small part.
6. **True** (often). Restarting clears the router's memory and fixes many problems. Not all problems, though.
7. **True.** On mobile data you're on the mobile company's network, with a different public IP.
8. **False.** Nobody owns the whole internet. It's a network of networks owned by many companies and governments, working together by shared protocols.

## Day 4: Exercises

1. **Local Area Network; Wide Area Network.**
2. The **router** (often together with a modem in one box).
3. **Bits per second**: usually **Mbps** (megabits per second).
4. DNS changes domain names (like google.com) into IP addresses.
5. **ipconfig**.
6. Small packets can take different paths if one is busy or broken, can be resent individually if lost, and let many people share the same cables at the same time.
7. They are **private** addresses, used only inside each home's LAN. Outside, each home is seen only by its router's **public** address, which is unique.
8. **Download:** data coming to you (watching, downloading). **Upload:** data going from you (sending photos, video calls). **Ping:** the time a small message takes to go and return (lower is better, important for calls and games).
9. HTTPS **encrypts** the connection, so people on the Wi-Fi or network can't read your passwords and data. It does **not** protect you from a **fake or dishonest** website, or from giving your password to the wrong site.
10. The router is in the same room, the first hop. Google's server is far away, through many routers and long cables.
11. 50 MB × 8 = 400 megabits. 400 ÷ 20 = **20 seconds**.
12. Protocol: `https`. Domain: `www.hec.gov.pk`. Path: `/english/services/students/Pages/default.aspx`. `.gov` = **government**; `.pk` = **Pakistan**. (HEC = the Higher Education Commission.)
13. `"computer science scholarship" site:gov.pk filetype:pdf`
14. Example: letters by post (weeks), or messages carried by travellers, or expensive phone calls from a PCO. The internet made it instant and almost free, with video. Something lost: maybe the patience and care of writing a long letter, or the joy of waiting for one. Your own answer counts.
15. **Good:** customers stay longer and may buy more; they like the shop and come back. **Risks:** strangers on his network (use a **separate guest Wi-Fi**); customers may use a lot of bandwidth and slow down his own work; someone could use his connection for something illegal.

---

## Day 5: Quiz answers and marking

### Section A (1 mark each)

1. **(b)** LAN
2. **(c)** router
3. **(c)** 172.16.300.4 (300 is more than 255)
4. **(b)** domain names into IP addresses
5. **(b)** Mbps
6. **(c)** `networks filetype:pdf site:gov.pk`

### Section B (2 marks each)

7. A small piece of data sent across a network (1 mark). Header: any 2 of: sender's (from) address, receiver's (to) address, the packet's number / order (1 mark).
8. The internet is the **network** (cables, routers, addresses); the web is a **service** of linked web pages that runs on it (1 mark). Any non-web service: email, WhatsApp, video calls, online games, file transfer (1 mark).
9. 40 × 8 = 320 megabits (1 mark). 320 ÷ 16 = **20 seconds** (1 mark).
10. `https` = protocol, `www.example.pk` = domain, `/shop/prices.html` = path (1 mark). The **s** means **secure**: the connection is encrypted, so others can't read what you send (1 mark).

### Section C (8 marks)

Answers depend on your computer. Mark like this:

- (a) 2 marks: a real IPv4 (like 192.168.x.x or 10.x.x.x) and a gateway (often ending in .1).
- (b) 2 marks: two average times, and a sentence like "the router is close, Google's server is far, through many routers."
- (c) 1 mark: any real hop count (usually between 8 and 20).
- (d) 2 marks: a search like `filetype:pdf site:hec.gov.pk` (1) and a real PDF title (1).
- (e) 1 mark: "No, because the public IP is the router's internet address, and the IPv4 from ipconfig is my private address inside the LAN."

Over 15 minutes? Take away 1 mark.

**Score out of 22. Write it in PROGRESS.md as X / 20 (if you got more than 20, write 20).**
