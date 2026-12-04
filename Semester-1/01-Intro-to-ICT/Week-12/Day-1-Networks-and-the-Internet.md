# ICT Week 12, Day 1: Networks: How Computers Talk to Each Other

**Type:** Lecture 1 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer connected to the internet (Wi-Fi or cable), your phone, notebook

---

## Welcome to Week 12

Assalam o Alaikum, my friend. Until now, we studied **one** computer: its parts, its files, its programs. But today almost no computer works alone. Your phone, your laptop and the university's computers are all connected to billions of others. This week you'll learn how. Today: what a **network** is, the machines that build it, and how a message from Buner reaches Dubai in less than a second.

## Yesterday, today, tomorrow

- **Last weeks:** one computer: hardware, software, files, documents, spreadsheets, slides.
- **Today:** **networks**: LAN, WAN, the internet, the devices (router, switch, modem), wired and wireless, **packets**, and speed.
- **Tomorrow:** **IP addresses**, **DNS**, the **web**, browsers, and **searching** well.

## Our story: The red light on the hill (Chapter 56)

On Monday evening, Zarak climbed the hill behind the village to the phone tower. Up close, it was huge: a tall metal frame with grey boxes and white panels pointing in different directions. The red light at the top blinked slowly.

A man in a uniform was sitting near the fence, drinking tea from a flask. A technician.

"Uncle," Zarak said, "can I ask you something? When I send a message from my phone to Dubai, where does it go?"

The technician laughed. "Nobody ever asks me that. Sit."

He pointed up at the panels. "First, your phone talks to **this** tower, by radio. Invisible waves, like a radio station, but both ways. Then the tower sends your message through a **cable**, a thin glass cable, down the valley, to a bigger building in Mardan, then to Peshawar, then to Karachi."

"And from Karachi? Over the sea?"

"**Under** the sea," the technician said. "There are cables lying on the bottom of the ocean, thousands of kilometres long, from Karachi to the whole world. Your message goes through the sea, as light."

Zarak looked down at his phone. All of that, in one second?

> **Big question for you:** Every time you send a message, it travels through towers, glass cables, buildings and the bottom of the ocean, built by thousands of people you will never meet. We use it every day without thinking. What other things in your life depend on the invisible work of strangers? Does knowing about it change how you feel about it?

---

## Today's goals

1. Explain what a **network** is and why we connect computers.
2. Tell the difference between a **LAN**, a **WAN** and the **internet**.
3. Name the network devices: **router, switch, modem, access point**.
4. Compare **wired** and **wireless** connections.
5. Explain **packets** and **bandwidth** (speed in Mbps).

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** 10 minutes + 5 minutes of the next **typing.com** lesson.

---

## Part 1: What is a network?

A **network** **[N1]** is two or more computers (or other devices) connected so they can **share** things.

What can they share?

| Share | Example |
|---|---|
| **Information** | sending a message, an email, a file |
| **Resources** **[N2]** | ten computers in a lab using **one** printer |
| **Internet connection** | everyone at home using one Wi-Fi |
| **Programs and storage** | the university's student portal, Google Drive |

Every device on a network is called a **node** **[N3]**: computers, phones, printers, smart TVs, even some fridges.

> 💭 **Pause and think:** A village is also a network. People are the nodes. Roads, visits and phone calls are the connections. What does your village share? (Water, a mosque, a school, news...) What happens to a person who is not connected to anyone?

---

## Part 2: Sizes of networks

| Name | Stands for | Size | Example |
|---|---|---|---|
| **PAN** | Personal Area Network | a few metres | your phone and wireless earphones (Bluetooth) |
| **LAN** **[N4]** | Local Area Network | one room or building | your home Wi-Fi; the computer lab at university |
| **MAN** | Metropolitan Area Network | a city | a city's network of offices or cameras |
| **WAN** **[N5]** | Wide Area Network | a country or the world | a bank connecting all its branches across Pakistan |

The **internet** **[N6]** is the biggest WAN of all: a **network of networks**. Your home LAN connects to your internet company's network, which connects to bigger networks, which connect to the whole world. Nobody owns the whole internet. It works because everyone agrees to follow the same rules.

Those rules are called **protocols** **[N7]**. A protocol is like the rules of a polite conversation: who speaks first, how to say "I didn't hear you, please repeat", how to say goodbye. Computers from different companies, in different countries, can talk because they follow the same protocols. The main ones are called **TCP/IP**. (You'll meet them properly in Year 3, in **Computer Networks**.)

---

## Part 3: The devices that build a network

| Device | What it does | Story picture |
|---|---|---|
| **Network card (NIC)** | the part inside every computer or phone that connects it to a network (wired or Wi-Fi) | your mouth and ears |
| **Switch** | connects many devices **inside** one LAN with cables, and sends each message only to the right device | the man in the post office who sorts letters to each house in the village |
| **Router** **[N8]** | connects **different networks** together (for example, your home LAN to the internet) and chooses the path for each message | the bus station that sends travellers to the right road |
| **Modem** | changes signals between your home and the internet company's line (phone line, fibre or cable) | a translator at the border |
| **Wireless access point** | sends and receives **Wi-Fi** radio signals | a loudspeaker that can also listen |

At home, one small box from your internet company often does **all** of these: router, switch, modem and Wi-Fi. People just call it "the router" or "the Wi-Fi device".

### Find yours

Look at the Wi-Fi box at home, the university or Uncle's shop (if there is one). Write in your notebook:

- The company name and model on the label.
- How many **cable sockets** it has (usually 4 yellow ones for your devices, and one different one for the internet line).
- How many lights, and what they say (Power, Internet, Wi-Fi, LAN...).

---

## Part 4: Wired and wireless

| | **Wired** (cable) | **Wireless** |
|---|---|---|
| Examples | **Ethernet** cable (LAN), **fibre optic** **[N9]** (glass cable, light) | **Wi-Fi** (home, about 30 metres), **mobile data** (4G, 5G from towers), **Bluetooth** (a few metres) |
| Speed | usually faster | usually slower |
| Reliability | very stable | can be weak through walls or far from the router |
| Freedom | you're tied to the cable | you can move around |
| Security | harder to listen in | signals travel through the air, so it needs a **password** and encryption |

**Fibre optic** cables carry data as **flashes of light** through glass as thin as a hair. They are the backbone of the internet: between cities, and across the oceans. Several of these **undersea cables** land in **Karachi** and connect Pakistan to the rest of the world. When one is damaged (it has happened: ships' anchors, earthquakes), the internet in the whole country can become slow.

---

## Part 5: Packets: how a message travels

You send a photo of 3 MB (Week 4!) to Dubai. It doesn't travel as one big piece. It is cut into thousands of small pieces called **packets** **[N10]**, each about **1,500 bytes**.

Each packet has:

- a **header**: the **from** address, the **to** address, and its **number** (packet 1 of 2,000, packet 2 of 2,000...);
- the **data**: a small piece of the photo.

The packets travel **separately**, maybe on **different paths** through different routers. At the other end, the receiving computer puts them **back in order** using their numbers. If one is missing, it asks for that one again.

**Picture it like this:** Bibi wants to send a long letter to her sister in Karachi, but the bus only takes postcards. So she writes the letter on 20 numbered postcards, each with the address. Some go by one bus, some by another. Her sister collects all 20 and reads them in order. If number 14 is missing, she phones Bibi: "Send 14 again."

Why packets? If one path is broken or busy, packets take another one. And many people can share the same cable at the same time, with their packets mixed together like cars on a road.

---

## Part 6: Speed: bandwidth

**Bandwidth** **[N11]** is how much data a connection can carry each second. It is measured in **bits per second**:

| Unit | Means | Example |
|---|---|---|
| **Kbps** | thousand bits per second | old dial-up internet |
| **Mbps** | **million** bits per second | most home and mobile internet today (e.g. 10–50 Mbps) |
| **Gbps** | billion bits per second | fibre in offices; undersea cables carry far more |

**Careful: bits, not bytes!** Internet speed is in **bits** (small **b**). File size is in **bytes** (big **B**). 1 byte = 8 bits (Week 4!).

**Example:** your connection is **8 Mbps**. How long to download a **10 MB** file?

1. 10 MB = 10 × 8 = **80 megabits**.
2. 80 ÷ 8 = **10 seconds** (in a perfect world; real life is often a bit slower).

### Try it: test your speed

1. On your computer or phone, open a browser and go to **fast.com** or **speedtest.net**.
2. Run the test. Write down: **download** speed (Mbps), **upload** speed (Mbps), and **ping** (ms).
3. **Download** = data coming **to** you. **Upload** = data going **from** you. **Ping** (or latency) = how many **milliseconds** a tiny message takes to go and come back. Lower ping is better.
4. Test again in a different place or at a different time (evening vs morning). Is it different? Why might that be?

---

## Summary (read twice)

- A **network** = devices connected to **share** information and resources.
- **PAN** (me) < **LAN** (building) < **MAN** (city) < **WAN** (country, world). The **internet** = a network of networks.
- **Protocols** are the shared rules (TCP/IP).
- **Switch** connects inside a LAN; **router** connects networks; **modem** translates signals; **access point** gives Wi-Fi.
- Wired (Ethernet, fibre) is faster and stable; wireless (Wi-Fi, 4G/5G, Bluetooth) gives freedom.
- Data travels in numbered **packets** that are put back together at the end.
- **Bandwidth** in **Mbps** (bits!). File sizes in **MB** (bytes). × 8 to convert.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Wrote 4 things networks share, with an example each.
- [ ] Learned PAN, LAN, MAN, WAN and an example of each.
- [ ] Looked at a real router; wrote its label, sockets and lights.
- [ ] Explained packets with the postcard story in my own words.
- [ ] Ran a speed test; wrote download, upload and ping.
- [ ] Worked out the 10 MB at 8 Mbps example.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Restart the router properly.** When the internet stops working, the most common fix is: unplug the router's power, wait **30 seconds**, plug it back in, and wait **2 minutes** for the lights. This clears the router's memory (RAM, Week 2!) and fixes many problems. Try this before calling anyone.

## Study tip

**Draw it.** Networks are easier to understand as pictures. Draw your home network: the router in the middle, lines to each device (phone, laptop, TV), and one line out to "the internet" (a cloud shape). Label everything. Drawing is thinking.

---

## Revision questions

1. What is a network? Give 2 reasons to connect computers.
2. What is the difference between a LAN and a WAN? Give one example of each.
3. What does a router do? How is it different from a switch?
4. Why is data sent in packets? What is in a packet's header?
5. Your internet is 4 Mbps. About how long does a 2 MB photo take to download? Show your working.

## Homework

1. Draw your home (or hostel) network, with every connected device. How many devices are connected? Ask your family if you're not sure. You'll probably be surprised.
2. Ask an older family member: "When did our family first use the internet? What did it feel like?" Write their answer in 3 lines.

---

## Connections: how today links to everything else

- **Week 2:** the network card is hardware; the router has its own CPU and RAM.
- **Week 4:** bits and bytes: Mbps vs MB, and the × 8.
- **Week 11:** Shahid's question: how can his brother in Dubai see his sheet?
- **Tomorrow:** IP addresses (every node's "house address"), DNS, and the web.
- **Computer Networks (Year 3):** a whole course on protocols, routing and packets.
- **Information Security (later years):** why wireless needs passwords and encryption.

## End of Chapter 56

The technician finished his tea and stood up. "Do you want to see something?"

He opened one of the grey boxes on the tower's fence. Inside were small blinking lights, rows of them, flashing so fast they almost looked steady.

"Every flash is a piece of somebody's message," he said. "A mother calling her son in Saudi. A student watching a lecture. A shopkeeper checking a price. All of them, right now, in this box."

Zarak stared at the tiny lights. Thousands of voices, cut into little pieces, flying through the valley.

"How does each piece know where to go?" he asked.

The technician closed the box. "Every device has an **address**," he said. "Like a house. Come back tomorrow, and I'll show you yours."

---

## A word for you before you sleep

Today you learned that the internet is not magic and not a cloud: it's towers, cables, glass, light, boxes with blinking lights, and rules that everyone agreed to follow. Understanding how something works is the first step to building it. Some of the people who will build Pakistan's networks in the future are sitting in classrooms right now, maybe just like you.

---

## Notes (hard words explained)

- **[N1] Network:** two or more devices connected so they can share information and resources.
- **[N2] Resource:** something useful that can be shared, like a printer, a file, storage space, or an internet connection.
- **[N3] Node:** any device connected to a network.
- **[N4] LAN (Local Area Network):** a network in one small area, like a home, an office or a lab.
- **[N5] WAN (Wide Area Network):** a network that covers a large area, like a country or the whole world.
- **[N6] Internet:** the worldwide network of networks that connects billions of devices using shared rules (TCP/IP).
- **[N7] Protocol:** a set of rules that devices follow to communicate with each other.
- **[N8] Router:** a device that connects different networks and decides the path each packet takes.
- **[N9] Fibre optic cable:** a cable made of very thin glass threads that carries data as flashes of light. Very fast.
- **[N10] Packet:** a small piece of data, with a header containing addresses and a number, that travels across a network.
- **[N11] Bandwidth:** the amount of data a connection can carry per second, measured in bits per second (Kbps, Mbps, Gbps).
