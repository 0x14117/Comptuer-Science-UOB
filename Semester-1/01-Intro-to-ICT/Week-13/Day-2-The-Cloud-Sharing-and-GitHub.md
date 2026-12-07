# ICT Week 13, Day 2: The Cloud: Storing, Sharing, Working Together, and GitHub

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer with internet, your Gmail account, `uncle-shop.xlsx` or any file of yours, notebook

---

## Welcome back

Yesterday you sent letters. Today you learn to share **whole files and folders** with anyone in the world, to **work on the same document at the same time** as someone else, and to never lose your work again. And you'll meet **GitHub**, the place where programmers keep their code, and where you'll keep yours for the next four years.

## Yesterday, today, tomorrow

- **Yesterday:** email addresses, recovery, To/CC/BCC, attachments, reply and forward, formal emails.
- **Today:** the **cloud**, **Google Drive**, **sharing permissions**, working together, **version history**, **backups**, and **GitHub**.
- **Tomorrow:** Lab 13: send a formal email with a file, share a sheet, and create your GitHub account.

## Our story: The sheet in two places at once (Chapter 62)

Zarak uploaded Shahid's sales sheet to **Google Drive**. He clicked **Share**, typed the brother's email address, chose **Viewer**, and pressed **Send**.

Two minutes later, Shahid's phone buzzed. A message from Dubai: "I can see it! Every number! I'm looking at it now."

Shahid laughed. Then Zarak typed a new sale into the sheet: **Samsung A15, Rs 42,000**.

Shahid's phone buzzed again. "Wait. A new line just appeared. Did you just sell a phone??"

Shahid stared at Zarak. "He's in **Dubai**. You're **here**. How is he seeing what you type, while you type it?"

"The sheet isn't on this computer, bhai," Zarak said. "It's on Google's computers, somewhere far away. I'm writing on it from here. Your brother is reading it from there. It's one sheet, and we're both looking at it through a window."

> **Big question for you:** Shahid and his brother are 2,000 kilometres apart, but looking at the same page at the same moment. Technology made distance almost disappear for information. But does it make distance disappear for **people**? Can a video call or a shared sheet replace being in the same room? What does technology connect, and what can it never connect?

---

## Today's goals

1. Explain what **the cloud** is, with its good sides and risks.
2. **Upload**, organise and open files in **Google Drive**.
3. **Share** a file with the right **permission**: Viewer, Commenter or Editor.
4. **Work together** on one document and use **version history**.
5. Make a simple **backup plan** (3-2-1).
6. Explain what **GitHub** is and why a computer science student needs it.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** 10 minutes + 5 minutes of the next **typing.com** lesson.

---

## Part 1: What is the cloud?

**The cloud** **[N1]** means **storing files and running programs on someone else's computers (servers), through the internet**, instead of only on your own device.

There's a famous joke among engineers: *"There is no cloud. It's just someone else's computer."* It's true! Google, Microsoft and others have huge buildings called **data centres** **[N2]**, full of thousands of servers, with your files saved on them (usually in more than one place, in case one breaks).

### Examples you already use

| Service | What it stores or does |
|---|---|
| **Gmail** | your emails (yesterday!) |
| **Google Drive** | files and folders. Free: **15 GB**, shared with Gmail and Google Photos. |
| **Google Docs / Sheets / Slides** | Word, Excel and PowerPoint **in the browser**, free |
| **Google Photos** / **iCloud** | your phone's photos |
| **OneDrive** | Microsoft's cloud, built into Windows |
| **WhatsApp backup** | your chats, saved to Google Drive or iCloud |
| **YouTube**, **Netflix** | videos stored on servers, streamed to you |

### Good sides and risks

| Good | Risks |
|---|---|
| Open your files from **any device**, anywhere | You need **internet** to reach them |
| Your phone breaks or is stolen: files are **safe** | If someone gets your **password**, they get everything (Week 14!) |
| **Share** easily: no 25 MB limit, no USB | Your files are on a company's computers: **privacy** questions |
| **Work together** at the same time | Free space is **limited** (15 GB fills up) |
| Automatic **saving** and **version history** | If you lose access to the account, you may lose the files |

> 💭 **Pause and think:** Bibi keeps the important money in a tin box at home. A bank keeps money for millions of people far away. Which is safer? Each has different dangers: a thief at home, or a problem at the bank. The cloud is like the bank for your files. Where would you keep your most important things, and why might "in two places" be the best answer?

---

## Part 2: Google Drive

Go to **drive.google.com** and sign in with your Gmail.

### Upload and organise

1. **+ New → Folder** → name it `BSCS Semester 1`. Inside it, make folders: `ICT`, `Programming`, `Calculus`, `Statistics`, `English`. (The same structure as your computer from Lab 1!)
2. Open `ICT` → **+ New → File upload** → choose `uncle-shop.xlsx` (or any file of yours). Or **drag** the file from File Explorer into the browser.
3. Double-click the file. Drive shows a preview. Click **Open with → Google Sheets**. Your Excel sheet opens **in the browser**, with formulas working!

### Make a file online

**+ New → Google Docs** (or Sheets, or Slides). It's a word processor in your browser. Type a title. Notice: there's **no Save button**. It saves **automatically**, every few seconds. ("Saved to Drive" appears at the top.)

---

## Part 3: Sharing and permissions

Click **Share** (top right of a file, or right-click it in Drive → **Share**).

### Who gets it

- **Add people:** type their **email addresses**. They get an email with a link.
- **General access:**
  - **Restricted**: only the people you added can open it. **(Safest.)**
  - **Anyone with the link**: anyone who gets the link can open it, even strangers if the link is forwarded.

### What they can do: permissions

| Permission **[N3]** | Can see | Can comment | Can change |
|---|---|---|---|
| **Viewer** | ✓ | | |
| **Commenter** | ✓ | ✓ | |
| **Editor** | ✓ | ✓ | ✓ (and can share it with others!) |

**Rule:** give the **smallest** permission that does the job.

| Situation | Permission |
|---|---|
| Shahid's brother wants to see the sales | **Viewer** |
| Your teacher wants to give feedback on your essay | **Commenter** |
| You and a classmate write a group report together | **Editor** |
| Submitting an assignment | **Viewer** (so nobody can change it after the deadline) |

**Sending a link instead of an attachment:** in Share, click **Copy link**, then paste it into an email. Good for **big** files (videos, many photos) that are over 25 MB.

---

## Part 4: Working together and version history

### Real-time collaboration

Open a Google Doc and share it as **Editor** with a friend (or open it on your phone **and** your computer at the same time). Type on one device: the text appears on the other within a second. Each person's **cursor** has a different colour and name. This is **real-time collaboration** **[N4]**.

**Comments:** select some text → **Insert → Comment** (or the 💬 button) → write "Please check this number". The other person can **reply** or **resolve** it. Teachers often give feedback this way.

### Version history: a time machine

Every change is remembered.

1. **File → Version history → See version history.**
2. On the right, a list of times: yesterday 8:15 PM, today 10:02 AM...
3. Click any time to see the document **as it was then**. Changes are coloured by person.
4. **Restore this version** to go back.

So if someone deletes half your group report by mistake (it happens!), you can bring it back in seconds.

> 💭 **Pause and think:** Version history means no mistake is final: you can always go back. In life, we can't restore yesterday's version of a conversation or a choice. But we can learn from it. Which do you think teaches more: being able to undo everything, or having to live with your mistakes?

---

## Part 5: Backups: the 3-2-1 rule

A **backup** **[N5]** is an extra copy of your files, so you don't lose them if something goes wrong: a broken laptop, a stolen phone, a virus, a spilled cup of tea.

The **3-2-1 rule**:

- **3** copies of important files (the original + 2 backups),
- on **2** different kinds of storage (e.g. laptop + USB stick),
- with **1** copy in a **different place** (e.g. the cloud, or a USB at a relative's house).

**For you, this semester:**

1. Original: your laptop (or the lab computer), in `BSCS\Semester-1`.
2. Copy 2: your `BSCS Semester 1` folder in **Google Drive**.
3. Copy 3: a **USB stick**, updated every Friday.

Set a reminder in your timetable: **"Friday: backup."**

---

## Part 6: GitHub: where programmers keep their work

### What is GitHub?

**GitHub** **[N6]** (github.com) is a website where people store **projects**, especially **code**, in the cloud. Over 100 million developers use it. Each project lives in a **repository** **[N7]** (people say **"repo"**): a folder of files with its full history.

It's built on a tool called **Git**, a **version control** **[N8]** system. Version control is like Google Docs' version history, but much more powerful: every time you save a set of changes, you write a short message, and Git remembers **exactly** what changed, when, and why. Programmers can go back to any earlier version, and many people can work on the same code without overwriting each other.

### Why you need it

- **Your portfolio:** your GitHub profile shows employers what you can **do**, not just what you studied. Many tech companies look at it before interviews.
- **Your code, safe:** every programming assignment for 4 years, in one place, with history.
- **Learning from others:** millions of free projects to read and learn from.
- **Fun fact:** the course you're reading right now is stored in a GitHub repository!

### README files and Markdown

Most repositories have a file called **README.md**: the "front page" of the project. It's written in **Markdown** **[N9]**, a very simple way to format text with symbols:

```
# My First Repository          ← a big heading
## About me                    ← a smaller heading
I am a **BSCS student** from Buner.   ← **bold**
- I like cricket                ← a bullet
- I am learning Python
```

GitHub turns those symbols into a nice-looking page automatically. Tomorrow, you'll make one.

---

## Summary (read twice)

- **The cloud** = your files and programs on someone else's servers, through the internet.
- **Google Drive**: 15 GB free; upload, folders, Docs/Sheets/Slides in the browser, autosave.
- **Share**: add people by email; **Restricted** is safest. Permissions: **Viewer < Commenter < Editor**. Give the smallest that works.
- **Real-time collaboration**, **comments**, and **version history** (a time machine).
- **3-2-1 backups**: 3 copies, 2 kinds of storage, 1 somewhere else.
- **GitHub**: repositories of code with **version control** (Git). Your future portfolio. **README.md** in **Markdown**.

---

## Checklist: tick when done

- [ ] 15 minutes typing.
- [ ] Explained the cloud with the "someone else's computer" joke; listed 3 good sides and 3 risks.
- [ ] Made the `BSCS Semester 1` folders in Google Drive.
- [ ] Uploaded a file and opened it with Google Sheets or Docs.
- [ ] Created a Google Doc; saw it save automatically.
- [ ] Practised the Share window (without sending yet); know Viewer, Commenter, Editor.
- [ ] Opened version history on a Google Doc.
- [ ] Wrote my 3-2-1 backup plan; added "Friday: backup" to my timetable.
- [ ] Can explain GitHub, repository, version control and README in my own words.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Drive search is powerful.** In Drive's search bar, try `type:pdf`, `owner:me`, or a word that's **inside** a document (Drive searches the text, and even words in photos!). Clicking the settings icon in the search bar shows more filters.

## Study tip

**Same folders everywhere.** Use the **same folder structure** on your laptop, your Drive and your USB stick: `BSCS / Semester 1 / Subject / Week`. When every place looks the same, backing up is just copying, and finding anything takes seconds.

---

## Revision questions

1. What is the cloud? Give 2 examples you use.
2. Name 3 good sides and 2 risks of storing files in the cloud.
3. What are the three sharing permissions? Which would you give a teacher who wants to give feedback?
4. What is the difference between "Restricted" and "Anyone with the link"?
5. What is version history? When would it save you?
6. Explain the 3-2-1 backup rule.
7. What is a repository? What is version control?

## Homework

1. Upload this week's files (and your Week 9–12 spreadsheets) into your `BSCS Semester 1` Drive folders. Then put copies on a USB stick. You now have 3 copies!
2. Ask 3 people (family, friends) if they have a **backup** of their phone's photos. If not, explain the 3-2-1 rule to one of them. Write what they said.

---

## Connections: how today links to everything else

- **Week 1, Lab 1:** the same `BSCS` folder structure, now in the cloud.
- **Week 3:** files, folders and paths, now on a server far away.
- **Week 12:** the data centres are just very big computers on the internet.
- **Tomorrow:** Lab 13: a formal email with a file, a shared sheet, and your GitHub account.
- **Week 14:** keeping your cloud account safe with strong passwords and 2-step login.
- **Programming Fundamentals:** your Python programs will live in your GitHub repositories.
- **Software Engineering (Year 2–3):** teams use Git and GitHub every day to build software together.

## End of Chapter 62

Shahid's brother called that night, on video, from Dubai. Shahid put the phone on the counter, facing Zarak.

"So you're the boy," the brother said. He was an engineer in a big building company. "The sheet is very good. But let me tell you something. In my office, we all work on the same files at the same time: engineers in Dubai, in Pakistan, in Egypt. And our software developers keep all their code on something called **GitHub**."

"I've heard of it," Zarak said. "Today."

The brother laughed. "When you write your first program, put it there. When I hire people, I look at their GitHub first. It shows me what they can **do**."

After the call, Zarak sat for a while. A man in Dubai, a stranger yesterday, had just given him advice about his future. All because of a sheet.

---

## A word for you before you sleep

Today your files learned to fly. They can live in two places at once, be shared with anyone in seconds, and go back in time. And you learned the name of the place where you'll keep your work for the next four years and beyond. Tomorrow, you'll make your first mark there. Sleep well.

---

## Notes (hard words explained)

- **[N1] The cloud:** files and programs stored on other people's servers and used through the internet.
- **[N2] Data centre:** a large building full of servers that store and process data for cloud services.
- **[N3] Permission:** what someone is allowed to do with a shared file: view, comment or edit.
- **[N4] Real-time collaboration:** several people working on the same document at the same time, each seeing the others' changes immediately.
- **[N5] Backup:** an extra copy of your files, kept so you can recover them if the original is lost or damaged.
- **[N6] GitHub:** a website where people store and share projects, especially code, using Git.
- **[N7] Repository (repo):** a project folder on GitHub (or in Git) that keeps all the files and their full history.
- **[N8] Version control:** a system that records every change to files over time, so you can see who changed what and go back to any earlier version.
- **[N9] Markdown:** a simple way to format text using symbols like `#` for headings and `**` for bold. Files end in `.md`.
