# ICT Week 2, Day 1: The Brain of the Computer (CPU) and Its Home (Motherboard)

**Type:** Lecture 1
**Time:** about 1 hour 30 minutes
**You need:** your notebook, a pen, a computer for typing, and a light switch in your room

---

## Welcome to Week 2

Assalam o Alaikum, my friend. You finished your first full week. Many people never get that far with anything new. You did. This week we do something exciting: we **open the box**. We look inside and meet the parts that make a computer work. Don't worry about big words. I will explain each one, one by one, like we are sitting together.

## Yesterday, today, tomorrow

- **Last week:** a computer does **Input → Process → Output** and **Storage**. Hardware is the body, software is the mind. RAM forgets, the disk remembers.
- **Today:** we meet the **CPU**, the part that does the **Process** step, and the **motherboard**, the board that connects everything.
- **Tomorrow:** we meet **memory and storage**, the parts that do the **Storage** step.

## Our story: Baba's question (Chapter 6)

Remember Baba's question at the end of last week? *"My bag used stones to remember. What does a machine use?"*

Zarak could not stop thinking about it. On Monday he ran to Uncle's shop. Uncle did not answer. Instead, he pointed at the light switch on the wall.

"Press it," Uncle said. Zarak pressed it. The light came on.

"Press it again." The light went off.

"That switch has only two answers," Uncle said. "**On** or **off**. Like a stone: **in** the bag, or **not in** the bag. Now imagine **billions** of tiny switches, so small you cannot see them, all inside one small chip. That chip is the brain of the computer. It does not use stones. It uses switches."

Zarak looked at the switch for a long time. *Billions?*

> **Big question for you:** A single switch only knows "on" or "off". It is very, very simple. Can something very clever be made out of billions of very simple things? Think about it: your body is made of tiny cells. A cell cannot think. But you can. How?

---

## Today's goals

By the end of today you will be able to:

1. Say what the **CPU** is and what it does.
2. Name the two main parts inside a CPU: the **Control Unit** and the **ALU**.
3. Explain what **GHz** and **cores** mean when you buy a computer.
4. Say what the **motherboard** is, and name 4 **ports** on a computer.

---

## Step 0: Typing warm-up (15 minutes)

On **keybr.com**. Write your speed. This week, try one new thing: **keep your eyes on the screen the whole time**, even when you make a mistake.

---

## Part 1: What is the CPU?

**CPU** stands for **Central Processing Unit**. It is a small, flat, square chip, about the size of a matchbox top or smaller.

The CPU is the part that **follows the instructions** of a program. Every click, every letter you type, every sum the calculator does: the CPU does that work.

Inside the CPU there are **billions of tiny switches** called **transistors** **[N1]**. Each one is on or off, just like Uncle's light switch. By turning these switches on and off in clever patterns, the CPU can add, compare, and make decisions.

> 💭 **Pause and think:** Baba's bag needed a person (Baba) to look inside and decide. The CPU decides by itself, but only by following the program's rules. So is the CPU more like Baba, or more like the bag? Or a little of both?

---

## Part 2: The two main parts inside the CPU

Think of a small office with two workers.

| Part | Simple name | What it does | Office example |
|---|---|---|---|
| **Control Unit (CU)** **[N2]** | The manager | Reads each instruction and tells the other parts what to do and when | The manager who reads the order and says "You, do this now" |
| **ALU (Arithmetic Logic Unit)** **[N3]** | The calculator | Does the maths (+, −, ×, ÷) and comparisons (is 5 bigger than 3?) | The clerk with the calculator who does the sums |

There are also tiny, super-fast storage boxes inside the CPU called **registers** **[N4]**. They hold the numbers the ALU is working on right now, like the clerk's small notepad.

### Worked example: what happens when you type 7 + 5 = in Calculator

1. **Input:** you press `7`, `+`, `5`, `=`. The keyboard sends these to the computer.
2. The **Control Unit** reads the instruction: "add these two numbers".
3. It puts `7` and `5` into two **registers**.
4. It tells the **ALU**: "add them".
5. The **ALU** adds: `7 + 5 = 12`. The answer goes into another register.
6. The Control Unit sends `12` to the screen. **Output!**

All of this takes less than a **billionth of a second** for each small step.

### The CPU's cycle: Fetch → Decode → Execute

The CPU does the same 3 steps again and again, all day:

```
   ┌──────────┐      ┌──────────┐      ┌──────────┐
   │  FETCH   │ ───► │  DECODE  │ ───► │ EXECUTE  │
   │ get the  │      │understand│      │  do it   │
   │instruction│     │   it     │      │          │
   └──────────┘      └──────────┘      └────┬─────┘
        ▲                                   │
        └───────────── next one ────────────┘
```

- **Fetch:** get the next instruction from memory.
- **Decode:** understand what it means.
- **Execute:** do it.

It is like reading a recipe: read the next line (fetch), understand it (decode), do it (execute), then go to the next line.

---

## Part 3: How fast is a CPU? GHz and cores

When you buy a laptop, the shop says things like **"Core i5, 2.4 GHz, 4 cores"**. Now you will understand them.

### Clock speed: GHz

Inside the computer, a tiny **clock** **[N5]** ticks very fast. On every tick, the CPU can do a small step of work.

- **1 Hz** (hertz) = 1 tick per second
- **1 MHz** (megahertz) = 1 million ticks per second
- **1 GHz** (gigahertz) = 1 **billion** ticks per second

So a **2.4 GHz** CPU ticks **2,400,000,000 times every second.** More GHz usually means faster.

### Cores

A **core** **[N6]** is one complete "worker" (with its own Control Unit and ALU) inside the CPU. A **4-core** CPU is like an office with **4 clerks** instead of 1. They can do 4 jobs at the same time.

### Worked example

Two laptops in a shop:

| | Laptop A | Laptop B |
|---|---|---|
| Clock speed | 2.0 GHz | 3.0 GHz |
| Cores | 4 | 2 |

**Question:** which one is better for doing many things at once, like a browser, music and Word together?
**Answer:** **Laptop A**. Each core is a little slower, but it has **4 workers**, so it can do more jobs at the same time. Laptop B is better for one heavy job that cannot be split.

> 💭 **Pause and think:** Is it better to have one very fast worker or four slower workers? It depends on the job! Building one wall: one fast worker might be better. Painting four rooms: four workers win. In life, when is it better to work alone, and when is it better to work in a team?

### Famous CPU makers

- **Intel:** Core i3, i5, i7, i9 (higher number = more powerful)
- **AMD:** Ryzen 3, 5, 7, 9
- **Phones:** Qualcomm Snapdragon, MediaTek, Apple

---

## Part 4: The motherboard: the home of everything

The **motherboard** **[N7]** is the big, flat, green (or black) board inside the computer. Everything connects to it: the CPU, the RAM, the storage, and all the **ports**.

Think of it as the **roads of a city**. The CPU is the government office, the RAM is the market, the disk is the warehouse. The motherboard is the network of roads that lets them send things to each other.

### Ports: the doors of the computer

A **port** **[N8]** is a hole (a socket) where you plug something in.

| Port | Looks like | What you plug in |
|---|---|---|
| **USB-A** | Flat rectangle | Mouse, keyboard, USB flash drive |
| **USB-C** | Small oval, works both ways up | New phones, chargers, new laptops |
| **HDMI** | Wide, with cut corners | A TV or a monitor (picture and sound) |
| **Audio jack** | Small round hole | Headphones, earphones |
| **Ethernet (LAN)** | Like a big phone socket | Internet cable |
| **Power** | Round or USB-C | The charger |

---

## Summary (read twice)

- The **CPU** is the brain. It follows instructions using **billions of tiny switches** (transistors), each just on or off.
- The **Control Unit** is the manager; the **ALU** does maths and comparisons; **registers** are its tiny notepads.
- The CPU repeats **Fetch → Decode → Execute** billions of times a second.
- **GHz** = how fast the clock ticks. **Cores** = how many workers.
- The **motherboard** connects everything, like the roads of a city. **Ports** are its doors.

---

## Checklist: tick when done

- [ ] 15 minutes typing, eyes on the screen.
- [ ] I can say what CPU stands for and what it does.
- [ ] I can explain Control Unit and ALU using the office example.
- [ ] I drew the Fetch → Decode → Execute circle in my notebook.
- [ ] I can explain "2.4 GHz, 4 cores" to a friend.
- [ ] I looked at my own computer or phone and found 3 ports.
- [ ] I answered the revision questions.
- [ ] I wrote all the [N] words in my word book.

## Skill tip

**Read the sticker.** Most laptops have a small sticker near the keyboard, like "Intel Core i5". Next time you are in a shop or at a friend's house, read the stickers. Then say to yourself what they mean. You are now able to understand what most people just ignore.

## Study tip

**Use a story to remember a list.** To remember Fetch, Decode, Execute, think of Bibi cooking: she **fetches** the recipe book, **decodes** (reads and understands) the next line, and **executes** it (cooks). Your brain remembers stories much better than lists.

---

## Revision questions

1. What does CPU stand for? What is its job?
2. What is the difference between the Control Unit and the ALU?
3. Write the 3 steps of the CPU cycle, and explain each in one line.
4. A CPU is "3.2 GHz". How many ticks is that in one second? (Write the full number.)
5. What is a motherboard? Use the "roads" example.

## Homework

1. Look at **your phone's** settings (Settings → About phone). Find the name of its **processor** (it may say "CPU", "chipset" or "processor"). Write it down.
2. Ask 2 people at home or in the bazaar what laptop or phone they have. Find out (from the sticker, box or settings) its CPU name. Bring your list to Day 4.

---

## Connections: how today links to everything else

- **Last week (Day 2):** you learned "the CPU is the brain". Today you saw *how* the brain works.
- **Tomorrow:** the CPU needs a place to get instructions and data from. That place is **memory**.
- **Week 4 and 5 of ICT:** you will learn **binary**, the language of on/off switches.
- **Digital Logic Design (Semester 2):** you will build tiny "brains" yourself from logic gates.
- **Computer Organization (Year 2):** you will learn the full detail of the CPU cycle, and even talk to the CPU in its own language (Assembly).

## End of Chapter 6

That night Zarak lay in bed and switched his bedside lamp on and off, on and off. "Billions of these," he whispered, "and they can do sums." But then a new question came: "If the CPU only does one tiny step at a time, where does it keep the whole recipe? Where does it keep all my photos?" Bibi's kitchen came to his mind: the recipe she knows by heart, and the old recipe book on the shelf. Tomorrow, he will learn why a computer has both.

---

## A word for you before you sleep

Today you understood what is inside a machine that most people use every day without any idea how it works. You now know what "Core i5, 2.4 GHz" means. Remember how strange those words looked one week ago? Your mind is already changing. Keep going.

---

## Notes (hard words explained)

- **[N1] Transistor:** a very, very small electronic switch. It can be on or off. A modern CPU has billions of them. You will study how they work in Digital Logic Design.
- **[N2] Control Unit (CU):** the part of the CPU that reads instructions and tells all the other parts what to do.
- **[N3] ALU (Arithmetic Logic Unit):** the part of the CPU that does maths (arithmetic) and comparisons like "bigger than" or "equal to" (logic).
- **[N4] Register:** a tiny, super-fast place inside the CPU that holds one number the CPU is working on right now.
- **[N5] Clock (in a CPU):** a part that sends a steady "tick" signal. The CPU does its steps in time with these ticks, like soldiers marching to a drum.
- **[N6] Core:** one complete processing unit inside a CPU. A "quad-core" CPU has 4 cores.
- **[N7] Motherboard:** the main circuit board inside a computer. It connects the CPU, memory, storage and ports together.
- **[N8] Port:** a socket on the computer where you plug in a cable or device.
