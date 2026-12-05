# ICT Week 12, Day 3: Lab 12: Find Your Addresses, Test Your Connection, Search Like a Pro

**Type:** Lab (hands-on practical)
**Time:** about 2 hours
**You need:** a **Windows** computer connected to the internet, your phone, notebook

---

## Hello, my friend

Today you look **inside** your own connection. You'll use real commands that network engineers use every day: find your IP addresses, send "ping" messages across the world, follow a packet's path router by router, and ask the DNS phonebook questions yourself. Then you'll race the clock in 10 search challenges. Write everything in your notebook as you go: today you are a network detective.

## Yesterday, today, tomorrow

- **Day 1:** networks, devices, packets, bandwidth.
- **Day 2:** IP addresses, DNS, URLs, HTTPS, searching, trusting sources.
- **Today:** real commands, a speed test, and search challenges.
- **Tomorrow:** practice: help Shahid's shop get connected, on your own.

## Our story: The technician's black window (Chapter 58)

On Wednesday, the technician came down from the hill to Uncle's shop. The shop's internet had been slow for a week.

He sat at the shop computer, pressed two keys, and a **black window** with white text appeared. He typed a short word and pressed Enter. Lines of numbers scrolled up.

"What's that?" Zarak asked. "It looks like the computers in old films."

"This is the **Command Prompt**," he said. "No pictures, no buttons. You type, the computer answers. It's the fastest way to ask a computer the truth about its network."

He typed `ping google.com`. Four lines came back, each with a number: **time=48ms**, **time=51ms**, **time=1203ms**, **Request timed out**.

"There," he said. "Your packets are getting lost. Not on the internet: here, inside the shop." He followed the cable from the computer to the wall, and from the wall to the router behind the counter. It was half pulled out, chewed at one end.

"Mice," Uncle said, disgusted.

The technician laughed. "The black window found your mouse."

> **Big question for you:** The shop's problem was invisible until someone asked the right question with the right tool. Buttons and pictures make computers easy, but they also hide what's really happening. Is it better to use something easily without understanding it, or to understand it even if it's harder? When does each one matter?

---

## Lab goals

1. Open the **Command Prompt** and run network commands safely.
2. Find your **private IP**, **default gateway** and **public IP**.
3. Use **ping**, **tracert** and **nslookup**, and explain what they show.
4. Run a **speed test** and compare results.
5. Solve **10 search challenges** using search operators, and fact-check a claim.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** 10 minutes. Then type these commands 3 times each, carefully: `ipconfig`, `ping google.com`, `tracert google.com`, `nslookup wikipedia.org`.

---

## Part A: The Command Prompt (5 minutes)

1. Press **Windows key**, type `cmd`, press **Enter**. A black window opens: the **Command Prompt** **[N1]**.
2. You'll see something like `C:\Users\Zarak>`. This is the **prompt**: the computer is waiting for your command. (`C:\Users\Zarak` is a folder path, Week 3!)
3. Type commands **exactly**, then press **Enter**.

**Safety:** the commands in this lab only **look**; they don't change anything. Don't type other commands you find online unless you understand them. Some can delete files.

**Useful keys:** **↑** brings back your last command. **Ctrl + C** stops a command that keeps running. `cls` clears the screen. `exit` closes the window.

---

## Part B: Your addresses (20 minutes)

### 1. ipconfig: my private address

Type:

```
ipconfig
```

Find the section for your connection (**Wireless LAN adapter Wi-Fi** or **Ethernet adapter Ethernet**). It looks something like this (your numbers will be different):

```
   IPv4 Address. . . . . . . . . . . : 192.168.1.7
   Subnet Mask . . . . . . . . . . . : 255.255.255.0
   Default Gateway . . . . . . . . . : 192.168.1.1
```

Write in your notebook:

| | My value |
|---|---|
| My **IPv4 address** (private) | |
| My **default gateway** **[N2]** (the router) | |
| Is there an **IPv6 address** too? (starts with letters and numbers with `:`) | yes / no |

The **default gateway** is your **router's** private address: the "door" from your LAN to the internet.

### 2. ipconfig /all: more details

Type `ipconfig /all`. Find:

- **Physical Address**: your network card's **MAC address** **[N3]**, like `3C-52-82-1A-7F-09`. Six pairs of **hex** digits (Week 5!). It's burned into the network card at the factory.
- **DNS Servers**: the "phonebook" your computer asks.

### 3. My public address

Open a browser and search: `what is my ip`. Google shows your **public** IP address at the top. Write it down.

**Compare:** is your public IP the same as your IPv4 from `ipconfig`? (It shouldn't be! The private one is inside your home; the public one is your router's address on the internet.)

### 4. Your phone

On your phone: **Settings → Wi-Fi** → tap the connected network (or the ⓘ / gear icon) → find **IP address**. Is it in the same `192.168.x.x` family as your computer? (If both are on the same Wi-Fi, the first three numbers are usually the same, and only the last one is different. Same street, different house!)

Now turn **off** Wi-Fi on the phone and use mobile data. Search `what is my ip` again. Did the public IP change? Why?

### 5. (Optional) Look at your router's page

Type your **default gateway** (for example `192.168.1.1`) into the browser's address bar. You'll probably see a **login page** for the router. **Stop there.** Don't try to log in or change anything unless the owner (your family, Uncle) is with you and agrees. Changing router settings can switch off the internet for everyone.

---

## Part C: Ping, tracert, nslookup (25 minutes)

### 1. ping: "Are you there?"

```
ping google.com
```

**Ping** **[N4]** sends 4 small packets to a computer and measures how long each one takes to come back.

```
Reply from 142.250.x.x: bytes=32 time=48ms TTL=117
...
Packets: Sent = 4, Received = 4, Lost = 0 (0% loss)
```

Write down: the **IP address** that google.com became (DNS did this!), the 4 **times** in ms, and the **loss %**.

Now ping these and compare the times:

| Ping | Time (average ms) | Where is it, roughly? |
|---|---|---|
| your default gateway (e.g. `ping 192.168.1.1`) | | in your room! |
| `ping google.com` | | probably a server near Pakistan |
| `ping bbc.co.uk` | | (some sites don't answer ping; if "timed out", try another) |
| `ping wikipedia.org` | | |

**What do you notice?** The router answers in 1–5 ms: it's metres away. Far computers take longer: the light has to travel through thousands of kilometres of cable, and through many routers.

### 2. tracert: the path of a packet

```
tracert google.com
```

**Tracert** **[N5]** (trace route) shows **every router** your packet passes through, one line per **hop** **[N6]**. It takes a minute. Some lines show `* * *` (that router doesn't reply; it's fine).

Write down: **how many hops** to google.com? What is hop 1? (It should be your default gateway!)

Now try `tracert wikipedia.org`. More hops or fewer?

> 💭 **Pause and think:** Your packet just went through maybe 10 to 20 routers, owned by different companies, maybe in different countries, in a fraction of a second, and every one of them helped it on its way without asking who you were. The internet works because of cooperation between strangers. What would happen if one big router decided not to cooperate?

### 3. nslookup: ask the phonebook yourself

```
nslookup wikipedia.org
```

**Nslookup** asks the DNS server for the IP address of a name. Write down the address(es) it gives. Then try `nslookup google.com` and `nslookup` followed by your university's domain.

Now try the opposite: type an IP address from your ping into the **browser** address bar. Some sites open (DNS wasn't needed!); many big sites refuse or show an error, because one server can host many websites, and it needs the **name** to know which one you want.

---

## Part D: Speed test (10 minutes)

1. Go to **fast.com** (then click "Show more info") or **speedtest.net**.
2. Run the test **3 times** in different situations and fill in:

| Situation | Download (Mbps) | Upload (Mbps) | Ping (ms) |
|---|---|---|---|
| Computer, near the router | | | |
| Phone on Wi-Fi, far from the router (another room) | | | |
| Phone on mobile data | | | |

3. **Calculate:** with your best download speed, how long would a **700 MB** file take? (MB × 8 ÷ Mbps = seconds. Then ÷ 60 for minutes.)

---

## Part E: 10 search challenges (30 minutes)

Use a timer: **3 minutes per challenge**. For each, write: (a) the **exact search** you typed, (b) the **answer**, (c) the **website** you trusted, and why.

1. **Exact phrase:** Who said, "The best way to predict the future is to invent it"? (Use quotes.)
2. **Domain:** Which country uses the domain ending `.np`? And `.ae`?
3. **Definition:** What is **latency**? Use `define:` and write the meaning in your own words.
4. **site:** Find the official website of the **Pakistan Telecommunication Authority** (hint: it's a `.gov.pk`). Write its URL.
5. **filetype:** Find a **PDF** about the **OSI model** (a famous network model you'll study in Year 3) from any `.edu` site. Write the title of the PDF.
6. **site: + topic:** Find the **Wikipedia** article about **Buner District**. Using only that article, what is the district's headquarters town?
7. **Minus:** Search for `python` but remove the snake: you should only get the programming language. What search did you use?
8. **OR:** Find the price of a **used** laptop **OR** computer in **Peshawar** on any shopping site. Write one example and its date.
9. **Current fact:** Who is the current **Vice Chancellor of the University of Buner**? Find it on the university's own website. Write the **date** you checked. (Why is the date important?)
10. **Fact-check:** Many people say, "The Great Wall of China can be seen from the Moon with the naked eye." True or false? Find **2** trustworthy sources and write who they are.

**Score yourself:** 1 mark for each correct answer **with** a trusted source. Out of 10.

---

## Expected result

- [ ] Notebook table: my private IP, default gateway, MAC address, DNS servers, public IP.
- [ ] Phone IP on Wi-Fi and public IP on mobile data compared.
- [ ] Ping times for 4 destinations; tracert hop counts for 2 sites; nslookup results.
- [ ] Speed test table (3 situations) and the 700 MB calculation.
- [ ] 10 search challenges, each with the search, the answer and the source.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| `'ipconfig' is not recognized` | Check the spelling: no spaces inside `ipconfig`. |
| `Request timed out` on ping | That computer may block ping (normal), or your connection has a problem. Try `ping google.com`. If that also fails, check your Wi-Fi. |
| `Ping request could not find host` | DNS can't find that name: check the spelling, or your internet is off. |
| tracert takes forever | Press **Ctrl + C** to stop it. You only need the first 10 to 15 hops. |
| You have no Windows computer | On a phone, use a free app like "Network Analyzer" or "Fing" (they show IP, ping and more), and do Parts D and E normally. |
| You see two IPv4 addresses | You may have a Wi-Fi and an Ethernet (or a VPN) adapter. Use the one with a Default Gateway. |

---

## Lab questions

1. What is the difference between your private IP, your public IP and your MAC address?
2. Why does pinging your router take 1–5 ms, but pinging a far server takes much longer?
3. What does each line of tracert show? What is hop 1, and why?
4. Why did your public IP change when your phone switched from Wi-Fi to mobile data?
5. Which search operator helped you most? Which challenge was hardest, and why?

## Submission

Send Afaq a screenshot of your `ping google.com` and `tracert google.com` results (Windows + Shift + S), and a photo of your 10 search answers. 📸

**Privacy note:** in screenshots you share, it's fine to show private IPs (192.168...). It's better to **hide your public IP** (cover it with a black box in Paint) because it can show roughly where you are.

---

## Checklist: tick when done

- [ ] Typing warm-up, with commands.
- [ ] Opened Command Prompt; used ↑, Ctrl + C, cls.
- [ ] ipconfig and ipconfig /all; notebook table filled.
- [ ] Public IP found; phone IP compared on Wi-Fi and mobile data.
- [ ] ping 4 destinations; tracert 2 sites; nslookup 3 names.
- [ ] Speed test 3 times; 700 MB calculation.
- [ ] 10 search challenges with sources.
- [ ] Lab questions answered; screenshots sent (public IP hidden).

## Skill tip

**ping -t** keeps pinging forever (until Ctrl + C). It's a great way to test a Wi-Fi signal: run `ping -t 192.168.1.1` on a laptop and walk around the house. Where the times jump or "Request timed out" appears, the signal is weak. That's where **not** to sit when you have an online exam.

## Study tip

**Keep a command notebook page.** Write every new command with one line about what it does: `ipconfig`: my addresses. `ping`: are you there, how fast? You'll learn many more commands in Programming and Operating Systems. One page now, a whole toolbox later.

---

## Connections: how today links to everything else

- **Week 3:** the Command Prompt shows folder paths; it's another way to talk to the operating system.
- **Week 4:** 32 bytes in a ping; bits and bytes in speeds.
- **Week 5:** MAC addresses and IPv6 are written in hex.
- **Week 14:** keeping your public IP private; safe Wi-Fi.
- **Programming Fundamentals:** you'll run your Python programs from a window like this one.
- **Operating Systems and Computer Networks (Years 2–3):** these commands, and many more, every week.

## End of Chapter 58

The technician fixed the cable with a new plug from his bag. He ran `ping -t google.com` and let it run. Every line now said 40-something ms. No losses.

"Fixed," he said. "Get a cat for the mice."

Uncle tried to pay him; he refused. "Your boy asks good questions," he said. "That's payment enough." He looked at Zarak. "When you finish university, come and work with us. We need people who understand the black window."

After he left, Zarak sat at the computer and typed `tracert google.com` again. He watched the hops appear one by one: the shop's router, then Mardan maybe, then Peshawar, then somewhere further. Each line was a building full of blinking lights, and a technician somewhere drinking tea.

---

## A word for you

Today you used the same commands that network engineers use to fix the internet. The black window isn't scary any more: it's a tool, and now it's yours. You also learned to find answers fast, and to check them. A person who can find out the truth, about a network or about the news, is a person others will come to for help.

---

## Notes (hard words explained)

- **[N1] Command Prompt:** a Windows program where you type text commands instead of clicking. Also called a **terminal** or **command line**.
- **[N2] Default gateway:** the router's address on your LAN. Packets for the internet are sent there first.
- **[N3] MAC address:** a permanent hardware address given to a network card by its maker, written as 6 pairs of hex digits.
- **[N4] Ping:** a small test message sent to another computer to see if it answers and how long it takes, in milliseconds.
- **[N5] Tracert (trace route):** a command that shows each router a packet passes through on the way to a destination.
- **[N6] Hop:** one step of a packet's journey, from one router to the next.
