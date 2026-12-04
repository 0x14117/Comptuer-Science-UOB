# ICT Week 2, Day 2: Memory and Storage: How a Computer Remembers

**Type:** Lecture 2 (with worked examples)
**Time:** about 1 hour 30 minutes
**You need:** your notebook, a computer for typing

---

## Welcome back

Good to see you again, my friend. Yesterday you met the brain. Today you meet its **memory**. This is the answer to Baba's big question from last week: "My bag used stones to remember. What does the machine use?" By the end of today, you will be able to answer Baba yourself.

## Yesterday, today, tomorrow

- **Yesterday:** the CPU is the brain. It uses billions of tiny on/off switches, and repeats **Fetch → Decode → Execute**.
- **Today:** where the CPU **fetches** from: **memory** (RAM, ROM, cache) and **storage** (hard disk, SSD, USB).
- **Tomorrow (Lab 2):** you will find the real CPU, RAM and storage of your own computer.

## Our story: Bibi's two memories (Chapter 7)

That evening, Zarak sat in the kitchen while Bibi cooked. She was making *chapli kebab*. She did not look at any book. Her hands just knew.

"Bibi, how do you remember all these recipes?"

"Some I keep in my head," she said, tapping her forehead. "Those are the ones I am using **today**. They are quick, I don't need to look." Then she pointed at an old notebook on the high shelf, its pages yellow. "But **all** my recipes, my mother's recipes, the ones for Eid and weddings, those are written in that book. My head can forget. The book does not."

Zarak's eyes grew wide. "Bibi! Your head is **RAM**, and your book is the **hard disk**!"

Bibi laughed. She had no idea what he meant. But she was right.

> **Big question for you:** Bibi's head is fast but forgets. Her book is slow but remembers forever. What about *you*? What is written in your "book" that you will never forget? And what is in your "head" today that will be gone next month? What decides which memories we keep?

---

## Today's goals

1. Explain the difference between **memory** and **storage**.
2. Explain **RAM**, **ROM** and **cache**, and say which one forgets when power goes off.
3. Compare **hard disk (HDD)**, **SSD**, **USB flash drive**, **memory card** and **cloud storage**.
4. Explain why a computer needs **both** fast memory and big storage.

---

## Step 0: Typing warm-up (15 minutes)

On **keybr.com**. Eyes on the screen. Write your speed.

---

## Part 1: Memory vs storage

These two words are easy to mix up. Let's make them clear.

| | **Memory** (main memory) | **Storage** |
|---|---|---|
| Example | RAM | Hard disk, SSD, USB |
| Speed | Very fast | Slower |
| Size | Smaller (for example 8 GB) | Bigger (for example 512 GB) |
| When power goes off | **Forgets** (cleared) | **Remembers** |
| Bibi's kitchen | Her head | Her recipe book |
| Job | Holds what you are using **right now** | Keeps everything **for later** |

A memory that forgets without power is called **volatile** **[N1]**. A memory that remembers without power is called **non-volatile** **[N2]**.

- RAM is **volatile**.
- Hard disk, SSD, USB are **non-volatile**.

> 💭 **Pause and think:** Why would anyone build a memory that forgets? Why not make *everything* like the hard disk? (Hint: think about speed and price. Bibi can't cook fast if she has to climb up to the shelf and read the book for every single step.)

---

## Part 2: The three kinds of memory

### 1. RAM (Random Access Memory)

- The computer's **working table**. When you open a program, it is copied from storage into RAM, so the CPU can reach it quickly.
- **Volatile**: cleared when power goes off.
- More RAM = you can open more programs at the same time without the computer becoming slow.
- Common sizes today: **4 GB** (slow for Windows), **8 GB** (good), **16 GB** (very good).

### 2. ROM (Read Only Memory)

- A small chip that holds the very first instructions the computer needs when you press the power button. These instructions are called the **BIOS** or **UEFI** **[N3]**. They wake up the computer and start Windows.
- **Non-volatile**: it remembers even with no power.
- "Read only" means normal users cannot change it easily.
- Bibi example: ROM is like the *Bismillah* she says before she starts cooking. It is always the same, and always the first step.

### 3. Cache

- A very small, **very** fast memory **inside or next to the CPU**.
- It keeps the things the CPU uses **most often**, so it does not have to wait for RAM.
- Bibi example: the salt and chilli she keeps right next to the stove, not in the cupboard.

### The memory "ladder"

```
           FASTEST, SMALLEST, MOST COSTLY
                    ▲
            ┌───────────────┐
            │   Registers   │  (inside CPU)
            ├───────────────┤
            │     Cache     │  (next to CPU)
            ├───────────────┤
            │      RAM      │  (main memory)
            ├───────────────┤
            │  SSD / Hard   │  (storage)
            │     disk      │
            └───────────────┘
                    ▼
           SLOWEST, BIGGEST, CHEAPEST
```

The higher you go, the faster but smaller. The lower you go, the bigger but slower. A computer uses all of them together.

---

## Part 3: Kinds of storage

| Storage | How it works (simple) | Good | Not so good |
|---|---|---|---|
| **Hard Disk Drive (HDD)** **[N4]** | A metal disk spins very fast, and a tiny arm reads and writes | Cheap, big sizes | Slow, can break if dropped, noisy |
| **Solid State Drive (SSD)** | Chips with no moving parts | Very fast, quiet, strong | Costs more for the same size |
| **USB flash drive** | Small SSD you can carry on a keychain | Easy to carry files | Easy to lose; can carry viruses |
| **Memory card (SD / microSD)** | Tiny chip card for phones and cameras | Very small | Easy to lose |
| **Cloud storage** **[N5]** | Your files are saved on big computers far away, through the internet | You can reach them from any device; safe if your phone is lost | Needs internet |

Examples of cloud storage: **Google Drive**, **OneDrive**, **iCloud**. You will make your own Google Drive in Week 13.

### Worked example: what happens when you open a photo

1. The photo is saved on the **SSD** (storage). It stays there even when the computer is off.
2. You double-click it. The computer **copies** the photo from the SSD into **RAM**.
3. The **CPU** fetches the photo from RAM (using **cache** for speed) and sends it to the **screen**.
4. You close the photo. It is removed from RAM. But it is still safe on the SSD.

### Worked example: why is my computer slow?

Ali's laptop has **4 GB RAM** and a **hard disk (HDD)**. It is very slow.

- **Reason 1:** small RAM. When RAM is full, Windows has to keep moving things between RAM and the slow disk.
- **Reason 2:** the HDD is slow to read.
- **Best cheap fix:** add more RAM (to 8 GB) and change the HDD to an SSD. These two changes can make an old laptop feel new.

> 💭 **Pause and think:** Your phone saves your photos to the cloud. That means your photos are on someone else's computer, in another country. Is that safer, or less safe, than keeping them only on your phone? Who else might be able to see them? There is no single right answer. Think about both sides.

---

## Summary (read twice)

- **Memory (RAM)** = fast, small, **forgets** without power (volatile). Bibi's head.
- **Storage (SSD, HDD, USB)** = slower, big, **remembers** (non-volatile). Bibi's book.
- **ROM** holds the start-up instructions (BIOS). **Cache** is a tiny, super-fast memory next to the CPU.
- The **memory ladder**: registers → cache → RAM → storage. Faster at the top, bigger at the bottom.
- When you open a file, it is **copied from storage into RAM** so the CPU can use it.

---

## Checklist: tick when done

- [ ] Typing practice done.
- [ ] I can explain memory vs storage using Bibi's head and book.
- [ ] I know what volatile and non-volatile mean.
- [ ] I can explain RAM, ROM and cache in one line each.
- [ ] I drew the memory ladder in my notebook.
- [ ] I can compare HDD and SSD.
- [ ] I answered the revision questions.
- [ ] I wrote today's [N] words in my word book.

## Skill tip

**Know your numbers.** When someone says "my phone has 8 GB RAM and 128 GB storage", you now know the first number is the working table and the second is the cupboard. Many people mix them up. You will not.

## Study tip

**Teach-back test.** Close this page. Try to explain the memory ladder to an empty chair, out loud, in 1 minute. Where you get stuck, that is exactly the part to read again.

---

## Revision questions

1. What is the difference between memory and storage? Give an example of each.
2. Which is volatile: RAM or SSD? What does volatile mean?
3. What is stored in ROM, and why does it need to be non-volatile?
4. Write 2 good points and 2 bad points of cloud storage.
5. Hamza's laptop is very slow. It has 4 GB RAM and an HDD. What 2 things would you suggest he upgrade, and why?

## Homework

1. On your phone, open **Settings → Storage** (or **About phone**). Write down: total storage, used storage, and RAM (if shown).
2. Make a small table in your notebook: list 5 things you own that **store data** (phone, memory card, USB, SIM card, etc.). For each, write: what kind of storage it is, and how much it holds.

---

## Connections: how today links to everything else

- **Yesterday:** the CPU **fetches** instructions. Today you learned *where* it fetches them from: RAM, using cache to go faster.
- **Last week (Lab 1):** when you pressed **Ctrl + S**, your words moved from RAM to the disk. Now you know exactly why.
- **Week 4 of ICT:** you will learn **bits, bytes, KB, MB, GB**: how memory is measured.
- **Operating Systems (Year 2):** you will learn how Windows decides what to keep in RAM and what to move to the disk.
- **Computer Organization (Year 2):** you will study the memory ladder (called the "memory hierarchy") in full detail.

## End of Chapter 7

That night Zarak went to Baba. "Baba, I know the answer to your question! The machine remembers with tiny switches. Some switches forget when the light goes, like Bibi's head. Some keep it forever, like her book."

Baba was quiet for a while. Then he said, "So the machine has a head and a book. Good. But Zarak, *you* have never seen these switches. How do you know they are really there?"

Zarak didn't have an answer. Tomorrow, in the lab, he will look for proof on a real computer.

---

## A word for you before you sleep

Today you answered a question that Baba, a wise man, could not answer. Knowledge is like that: one day you are the student, and the next day you are the one explaining. Every lesson you finish makes you a person others can learn from. That is a beautiful thing to become.

---

## Notes (hard words explained)

- **[N1] Volatile:** loses its data when the power is switched off. RAM is volatile.
- **[N2] Non-volatile:** keeps its data even with no power. SSDs, hard disks, USB drives and ROM are non-volatile.
- **[N3] BIOS / UEFI:** small programs saved in ROM that start the computer when you press the power button. They check the hardware and then load Windows. UEFI is the newer version of BIOS.
- **[N4] Hard Disk Drive (HDD):** an older kind of storage with a spinning metal disk inside. Cheaper but slower than an SSD.
- **[N5] Cloud storage:** saving your files on big computers owned by companies (like Google or Microsoft), which you reach through the internet.
