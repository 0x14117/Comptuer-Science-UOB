# ICT Week 2, Day 3: Lab 2: Find the Brain and Memory of Your Own Computer

**Type:** Lab (hands-on practical)
**Time:** about 1 hour 45 minutes
**You need:** a Windows 10 or 11 computer, your notebook. No internet needed (except for typing). **You will not open the computer case.** We look inside using Windows itself.

---

## Hello, detective

Today you are a detective, my friend. Your job is to find **proof**. For two days we talked about CPUs, cores, RAM and SSDs. But talking is not enough. Today you will make the computer **tell you** what is inside it. Follow me step by step. Write every clue in your notebook.

## Yesterday, today, tomorrow

- **Day 1:** the CPU, cores, GHz, the motherboard and ports.
- **Day 2:** RAM, ROM, cache, and storage (HDD, SSD, USB, cloud).
- **Today:** find all of these on a **real** computer and write a "report card" for it.
- **Tomorrow:** practise alone, and plan your own dream computer.

## Our story: Proof (Chapter 8)

Baba's question had stayed in Zarak's head all night: *"You have never seen these switches. How do you know they are really there?"*

In the morning he told Uncle. Uncle smiled. "Baba is a wise man. A good engineer never says 'I believe'. A good engineer says 'I checked'." He sat Zarak in front of an old computer. "You cannot see a transistor with your eyes. But you can ask the computer to **tell you** about itself. Let's go and find your proof."

> **Big question for you:** There are many things we believe but have never seen with our own eyes: the inside of our own body, the far side of the moon, a tiny atom. When is it fair to believe something you cannot see? What kind of proof is good enough for you?

---

## Lab goals

1. Find your computer's **CPU name, speed and cores**.
2. Find how much **RAM** it has.
3. Find its **storage** drives, their size and free space.
4. Watch the CPU and RAM **working live** in Task Manager.
5. Use a USB drive safely (if you have one).
6. Write a **Computer Report Card**.

---

## Step 0: Typing warm-up (15 minutes)

On **keybr.com**. Write your speed.

---

## Part A: Find the CPU and RAM (System "About" page)

1. Press **Windows key + I**. This opens **Settings**.
2. Click **System** (on the left in Windows 11, or the first box in Windows 10).
3. Scroll down to the bottom and click **About**.
4. Look under **Device specifications**. Find and **write down**:
   - **Processor:** (example: `Intel(R) Core(TM) i5-8250U CPU @ 1.60GHz`)
   - **Installed RAM:** (example: `8.00 GB`)
   - **System type:** (example: `64-bit operating system`)
5. Under **Windows specifications**, write down the **Edition** (example: `Windows 11 Home`).

**Shortcut:** you can also press **Windows key + Pause/Break** on some keyboards to jump straight to this page.

### How to read the processor name

Take the example `Intel Core i5-8250U @ 1.60GHz`:

| Part | Meaning |
|---|---|
| Intel | The company |
| Core i5 | The family (i3 basic, i5 middle, i7 high, i9 top) |
| 8250U | The model. The first number (8) is the "generation". "U" means a low-power laptop chip |
| 1.60 GHz | Clock speed: 1.6 billion ticks per second |

> 💭 **Pause and think:** You just read a line that, last week, looked like random letters and numbers. Now every part means something. That is what learning really is: the same world, but you see more of it.

---

## Part B: Watch the computer think (Task Manager)

1. Press **Ctrl + Shift + Esc**. This opens **Task Manager** **[N1]**.
2. If it is small, click **More details** at the bottom.
3. Click the **Performance** tab (in Windows 11 it is an icon on the left that looks like a heartbeat graph).
4. Click **CPU**. Look at the top-right and bottom. Write down:
   - The CPU name and **Base speed**
   - **Cores:** (how many workers)
   - **Logical processors** **[N2]**
   - **Utilization** **[N3]** (how busy it is right now, in %)
5. Now an experiment. Keep Task Manager open. Open 3 or 4 programs quickly (Notepad, Calculator, File Explorer, a browser). Watch the **CPU graph**. Does it jump up? Write what you see.
6. Click **Memory**. Write down:
   - Total RAM
   - **In use** (how much RAM is being used right now)
7. Close the programs you opened. Watch the **Memory in use** go down. That is RAM being emptied, just like Bibi forgetting today's recipe after cooking.

**This is your proof, Baba!** Those moving graphs are billions of tiny switches working in real time.

---

## Part C: Find your storage drives

1. Press **Windows key + E** to open File Explorer.
2. On the left, click **This PC**.
3. Under **Devices and drives**, you see your drives. Usually:
   - **Local Disk (C:)**: the main drive where Windows lives.
   - Maybe **(D:)** or more.
4. For each drive, write down the **total size** and the **free space** (the blue bar shows how full it is; red means almost full).
5. Is it an SSD or HDD? Go back to **Task Manager → Performance**, click **Disk 0**. At the top-right it often says **SSD** or **HDD**. Write it down.

---

## Part D: Use a USB flash drive safely (if you have one)

1. Plug the USB into a **USB-A** port.
2. It appears in **This PC** as a new drive (example: **USB Drive (E:)**).
3. Open your **ICT** folder. **Copy** your `my-first-file` from Week 1 (Ctrl + C).
4. Open the USB drive and **paste** it (Ctrl + V). Now you have a **backup** **[N4]**.
5. **Eject safely:** right-click the USB drive in This PC → **Eject**. Wait for the message "Safe to remove". Then pull it out.

Why eject? Windows may still be writing to the USB. Pulling it out early can damage the file, just like pulling the power plug (remember Week 1, Lab 1).

> No USB? Skip Part D. You will do backups with Google Drive in Week 13.

---

## Part E: Write the Computer Report Card

In Notepad, type this and fill it in with **your** clues. Save it as `computer-report-card` in a new folder `ICT\Week-02`.

```
COMPUTER REPORT CARD
Checked by: (your name)
Date:

CPU (the brain)
  Name:
  Speed (GHz):
  Cores:
  Logical processors:

RAM (Bibi's head)
  Total:
  In use when only Task Manager is open:
  In use with 4 programs open:

Storage (Bibi's book)
  Drive C: size ____ free ____  (SSD or HDD?)
  Other drives:

Operating system
  Edition:
  32-bit or 64-bit:

My opinion: Is this computer fast or slow for a student? Why?
(Use what you learned: GHz, cores, RAM size, SSD/HDD.)
```

---

## Expected result

- [ ] A file `computer-report-card.txt` in `ICT\Week-02` with **every** line filled in.
- [ ] Notes in your notebook about the CPU graph when you opened many programs.
- [ ] (If you had a USB) a backup of `my-first-file` on it, and the USB ejected safely.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| I cannot find "About" | In the Settings search box (top), type `about`, then click **About your PC**. |
| Task Manager opens very small | Click **More details** at the bottom-left. |
| I don't see "Cores" | Make sure you clicked **CPU** inside the **Performance** tab, not the Processes tab. |
| My USB does not appear | Try another USB port. Wait 10 seconds. If it still does not appear, the USB may be broken. |
| It says "This device is currently in use" when I eject | Close any file or folder from the USB, then try Eject again. |
| I am at a lab computer and cannot open Settings | Ask the lab staff. Or use Task Manager only; it shows CPU and RAM too. |

---

## Lab questions (answer in your notebook)

1. How many cores does your computer have? How many logical processors? Are they the same number?
2. What happened to CPU % when you opened many programs at once? Why?
3. What happened to "Memory in use" when you closed the programs? Which word from Day 2 explains this?
4. Is your C: drive an SSD or HDD? Based on Day 2, is that good or bad for speed?
5. Why do we eject a USB before pulling it out?

## Submission

Send Afaq a photo of your **Computer Report Card** and a screenshot of **Task Manager → Performance → CPU**. 📸
(To take a screenshot: press **Windows key + Shift + S**, drag a box around the area, then paste it into WhatsApp Web or Paint with Ctrl + V.)

---

## Checklist: tick when done

- [ ] Typing warm-up done.
- [ ] Found CPU name, speed and cores in Settings → About.
- [ ] Opened Task Manager with Ctrl + Shift + Esc.
- [ ] Watched CPU % and Memory change while opening and closing programs.
- [ ] Found drive sizes and free space in This PC.
- [ ] Found if the drive is SSD or HDD.
- [ ] (If USB) copied a file and ejected safely.
- [ ] Filled in and saved the Computer Report Card.
- [ ] Answered the 5 lab questions.
- [ ] Sent the photo and screenshot to Afaq.

## Skill tip

**Ctrl + Shift + Esc is a lifesaver.** When a program freezes and nothing works, open Task Manager, click the frozen program in the **Processes** tab, and click **End task**. Every IT support person uses this daily.

## Study tip

**Learn by checking, not just believing.** Today you checked facts yourself instead of just reading them. Do this in every subject. When a book says something, ask: "Can I test this?" In programming, you will test everything by running it.

---

## Connections: how today links to everything else

- **Day 1 and 2:** every word you learned (cores, GHz, RAM, SSD) you have now **seen** on a real computer.
- **Week 1, Lab 1:** you used Ctrl + S, File Explorer and safe shut-down. Today you added safe USB eject: the same idea of "don't cut the writing in the middle".
- **Week 3 of ICT:** Task Manager shows **programs** (software). Next week we learn all about software.
- **Operating Systems (Year 2):** you will learn what the "Processes" tab in Task Manager really means. It is one of the most important ideas in Computer Science.

## End of Chapter 8

That evening Zarak showed Baba a photo on his phone: the Task Manager graph, jumping up and down. "Baba, look. This is the computer's heartbeat. When I gave it work, it went up. When I closed the work, it went down. The switches are real."

Baba looked at it for a long time. "So you checked," he said. "You did not just believe your uncle. Good. That is how a person becomes wise." Then he smiled. "Now, can you do it all again, alone, with no one beside you?"

---

## A word for you

Today you did what real engineers and scientists do: you did not just believe, you **checked**. That habit, more than any fact, will make you excellent in this degree. Keep asking "how do I know?". It is the most powerful question in the world.

---

## Notes (hard words explained)

- **[N1] Task Manager:** a Windows program that shows which programs are running and how much CPU, memory and disk they use. It can also close frozen programs.
- **[N2] Logical processors:** some CPUs let each core do 2 jobs at once (Intel calls this "Hyper-Threading"). So 4 cores can show as 8 logical processors.
- **[N3] Utilization:** how busy something is, shown as a percent. 0% = doing nothing; 100% = fully busy.
- **[N4] Backup:** an extra copy of your files kept in another place, so you don't lose them if one copy is lost or damaged.
