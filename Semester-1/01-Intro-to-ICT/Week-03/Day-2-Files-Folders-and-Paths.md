# ICT Week 3, Day 2: Files, Folders, Paths and File Types

**Type:** Lecture 2 (with worked examples)
**Time:** about 1 hour 30 minutes
**You need:** your notebook, a computer

---

## Welcome back

Hello again, my friend. Yesterday you learned that the operating system has 5 jobs. Today we look closely at **job number 3: managing files**. This may sound boring, but it is not. Every programmer, every office worker, every engineer uses these ideas every single day. If you master them now, you will save yourself hundreds of hours in your life.

## Yesterday, today, tomorrow

- **Yesterday:** software is the mind. System software (OS, drivers) and application software (apps). The OS has 5 jobs.
- **Today:** **files**, **folders**, **paths** and **file extensions**: how the OS keeps everything in order.
- **Tomorrow (Lab 3):** you become a master of File Explorer, and install your first program.

## Our story: Bibi's recipe book has chapters (Chapter 12)

Zarak climbed up and took down Bibi's old recipe book. It was thick and heavy. He was surprised: it was not a mess. It had **sections**: "Rice", "Meat", "Sweets", "Eid", "Guests". Inside "Rice" there were smaller parts: "Pulao", "Biryani", "Plain rice".

"Bibi, who taught you to organise it like this?"

"Nobody," she said. "After a few years, I couldn't find anything. So I made sections. Then sections inside sections. Now, if I want my mother's biryani, I go: **book → Rice → Biryani → Amma's biryani**. I never get lost."

Zarak wrote it down exactly like that, with arrows. Without knowing it, Bibi had just told him the **path** to a file.

> **Big question for you:** Bibi organised her book only after she got lost many times. Do people usually learn order only after they suffer from disorder? Is it possible to learn it **before** the pain? What is one part of your life that would be easier with a little more order?

---

## Today's goals

1. Explain **file**, **folder** and **sub-folder**.
2. Read and write a **file path** like `C:\Users\Ali\Documents\BSCS\notes.txt`.
3. Name 10 common **file extensions** and what they mean.
4. Know how programs are **installed** and **uninstalled**.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Correct finger for every key.

---

## Part 1: Files and folders

- A **file** is one saved piece of work: a letter, a photo, a song, a program. Like **one recipe**.
- A **folder** (also called a **directory** **[N1]**) is a container that holds files and other folders. Like a **section** in Bibi's book.
- A folder inside another folder is a **sub-folder**.

The way folders sit inside folders makes a **tree** **[N2]** shape (upside down, with the root at the top):

```
C:  (the root, the "book" itself)
└── Users
    └── Zarak
        ├── Documents
        │   └── BSCS
        │       └── Semester-1
        │           ├── ICT
        │           │   └── my-first-file.txt
        │           └── Programming
        ├── Pictures
        │   └── eid-2026.jpg
        └── Music
```

You built part of this tree yourself in Week 1, Lab 1!

---

## Part 2: The file path: the address of a file

A **path** **[N3]** is the full address of a file, from the root to the file. Like a home address: Country → City → Street → House.

In Windows, a path looks like this:

```
C:\Users\Zarak\Documents\BSCS\Semester-1\ICT\my-first-file.txt
```

How to read it:

| Part | Meaning |
|---|---|
| `C:` | The drive (the disk). Remember "Local Disk (C:)" from Lab 2 |
| `\` | A **backslash**: it means "go inside" |
| `Users\Zarak` | The user's personal folder |
| `Documents\BSCS\Semester-1\ICT` | The folders, one inside the other |
| `my-first-file` | The file's name |
| `.txt` | The file's **extension** (type) |

### Worked example 1: writing a path

**Question:** Bibi's mother's biryani recipe is a file called `amma-biryani.docx`, inside folder `Biryani`, inside `Rice`, inside `Recipes`, inside `Documents`, for user `Bibi` on drive `D:`. Write the path.

**Answer:** `D:\Users\Bibi\Documents\Recipes\Rice\Biryani\amma-biryani.docx`

### Worked example 2: reading a path

**Path:** `C:\Users\Sana\Pictures\Wedding\mehndi-01.jpg`

- **Drive:** C:
- **Folders:** Users → Sana → Pictures → Wedding
- **File name:** mehndi-01
- **Type:** .jpg (a photo)

> 💭 **Pause and think:** Every file in the computer has exactly **one** path. No two files can have the same full path, just as no two houses can have the exact same address. Why is this rule so important? What would happen if two houses had the same address?

---

## Part 3: File extensions: what type is this file?

The **extension** is the letters after the last dot. It tells Windows **which program** should open the file.

| Extension | Type | Opens with |
|---|---|---|
| `.txt` | Plain text | Notepad |
| `.docx` | Word document | MS Word, LibreOffice Writer |
| `.xlsx` | Spreadsheet | MS Excel, LibreOffice Calc |
| `.pptx` | Presentation | PowerPoint |
| `.pdf` | PDF document (looks the same on every device) | Browser, PDF reader |
| `.jpg` / `.png` | Picture | Photos app |
| `.mp3` | Music / sound | Media player |
| `.mp4` | Video | Media player |
| `.zip` | Compressed folder **[N4]** (many files squeezed into one) | File Explorer |
| `.exe` | **A program** (an application that runs) | Windows itself |
| `.py` | A **Python** program | Python (you will write these soon!) |

### ⚠️ Be careful with `.exe`

An `.exe` file is a program. When you open it, it **runs** and can do anything on your computer. A file called `photo.jpg.exe` is **not a photo**. It is a program pretending to be a photo. This is a common trick used by viruses. Never open an `.exe` you didn't expect.

> 💭 **Pause and think:** `photo.jpg.exe` wears a mask. Its name says one thing; its real type is another. Where else in life do things pretend to be something they are not? How do you learn to look at the "real extension" of people, offers or news?

---

## Part 4: Installing and uninstalling programs

**Installing** **[N5]** means putting a program onto the computer so it can run.

### Safe ways to install

1. **Microsoft Store** (on Windows 10/11): the safest.
2. **The official website** of the program (for example, `python.org` for Python).

**Never** install from random websites, pop-up ads, or "free download" links you don't trust.

### What happens when you install

```
Installer (.exe)  ──►  copies program files to C:\Program Files\...
                  ──►  adds it to the Start menu
                  ──►  tells Windows "this program exists"
```

### Uninstalling

Settings → **Apps** → find the program → **Uninstall**. This removes it properly. (Just deleting its icon from the desktop does **not** uninstall it. The icon is only a **shortcut** **[N6]**.)

---

## Summary (read twice)

- A **file** = one saved work. A **folder** = a container. Folders inside folders make a **tree**.
- A **path** is a file's full address: `C:\Users\...\file.ext`. The `\` means "go inside".
- The **extension** (`.docx`, `.jpg`, `.exe`, `.py`) tells the type and which program opens it.
- Be careful with `.exe`: it is a program, and it can be a trick.
- Install only from the **Microsoft Store** or **official websites**. Uninstall through **Settings → Apps**.

---

## Checklist: tick when done

- [ ] Typing practice done.
- [ ] I can explain file, folder and sub-folder using Bibi's book.
- [ ] I drew a folder tree in my notebook.
- [ ] I can read and write a file path.
- [ ] I know at least 10 extensions and what opens them.
- [ ] I understand the `.jpg.exe` trick.
- [ ] I know how to install safely and uninstall properly.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Name files well, from day one.** A good name says what it is and when: `ICT-week3-notes.txt`, not `new file (2).txt`. Use **dashes** not spaces, and no strange symbols. In programming, bad names cause real errors.

## Study tip

**Draw the tree.** Whenever you feel lost in folders, draw the tree on paper. Seeing the shape makes it simple. Programmers draw trees all the time, and you will draw many more in Data Structures (Year 2).

---

## Revision questions

1. What is the difference between a file and a folder?
2. Write the path for a file `result.pdf` in folder `Semester-1` in folder `BSCS` in `Documents` of user `Zarak` on drive C:.
3. What do these extensions mean: `.xlsx`, `.mp4`, `.pdf`, `.py`?
4. Why is `homework.docx.exe` dangerous?
5. Your friend deleted a program's icon from the desktop and thinks the program is gone. Is it? Explain.

## Homework

1. On paper, draw the folder tree of **your phone's** gallery or files app (just the main folders you can see: Camera, WhatsApp Images, Downloads, etc.).
2. Write the **path** (with arrows is fine) to one photo on your phone.

---

## Connections: how today links to everything else

- **Week 1, Lab 1:** you made the `BSCS → Semester-1 → ICT` tree. Today you learned its proper name: a path.
- **Yesterday:** managing files is job number 3 of the OS.
- **Tomorrow (Lab 3):** you practise everything here on the computer and install a real program.
- **Programming Fundamentals:** every Python program is a `.py` file, and your programs will read and write files using paths.
- **Data Structures (Year 2):** the folder tree is a real "tree" data structure.

## End of Chapter 12

That night Zarak made a list on paper of every folder on Uncle's old computer, drawn as a tree. It went down and down, like the roots of the chinar tree near the mosque. At the very bottom, in a folder called `Downloads`, he found a strange file: `free-cricket-game.mp4.exe`.

He was about to double-click it. Then he stopped. "A video... that is a program?" He did not open it. Tomorrow he would ask Uncle. And he would learn to see every file's real face.

---

## A word for you before you sleep

Today's lesson was about **order**. It is not the most exciting topic, but it is one of the most powerful. Clear order outside helps make clear thinking inside. You are building a mind that can hold a whole degree, one folder at a time.

---

## Notes (hard words explained)

- **[N1] Directory:** another word for folder. Programmers often say "directory".
- **[N2] Tree (folder tree):** the shape made by folders inside folders: one root at the top, branches going down.
- **[N3] Path:** the full address of a file or folder, showing every folder from the drive to the file.
- **[N4] Compressed folder (.zip):** many files packed and squeezed into one smaller file, easy to send or store.
- **[N5] Install:** to copy a program onto a computer and set it up so it can be used.
- **[N6] Shortcut:** a small icon that points to a program or file somewhere else. Deleting a shortcut does not delete the real program.
