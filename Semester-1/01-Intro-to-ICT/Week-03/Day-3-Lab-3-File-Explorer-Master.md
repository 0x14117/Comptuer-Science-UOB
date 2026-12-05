# ICT Week 3, Day 3: Lab 3: Become a File Explorer Master (and Install Your First Program)

**Type:** Lab (hands-on practical)
**Time:** about 2 hours
**You need:** a Windows 10 or 11 computer. Internet only for Part G (installing a program); if you have no internet, skip Part G and do it later.

---

## Hello, my friend

Today you will move through folders like Bibi moves through her kitchen: fast, sure, without thinking. Many people use computers for years and never learn what you will learn in the next two hours. Go slowly. Do every step. If your screen looks a little different, look for the same words.

## Yesterday, today, tomorrow

- **Day 1:** software, the OS and its 5 jobs.
- **Day 2:** files, folders, paths, extensions, safe installing.
- **Today:** do it all with your own hands, and install a real program.
- **Tomorrow:** a "messy folder" challenge you must clean up alone.

## Our story: The file with a mask (Chapter 13)

Zarak showed Uncle the strange file: `free-cricket-game.mp4.exe`.

Uncle's face became serious. "Good thing you didn't open it. Look." He clicked a few buttons in File Explorer, and now every file showed its full name with its real extension. "Windows hides the last part of the name to look 'simple'. But it also hides the truth. This file pretends to be a video. Really, it is a program. Probably a virus."

He deleted it. Then he said, "Today I will teach you to see every file's true face. A good engineer always turns on the light before walking into a room."

> **Big question for you:** Windows hides extensions to make things "simple" for people. But hiding things can also make people easier to trick. Is it always good to make things simple? When does "simple" become "dangerous"? Who should decide what you are allowed to see?

---

## Lab goals

1. Show **file extensions** and **hidden items**.
2. Use the **address bar** to see and type paths.
3. Change **views**, **sort** files, and see file **properties**.
4. **Copy**, **cut**, **paste**, **rename**, **delete** and **restore** files with shortcuts.
5. **Search** for files.
6. **Zip** and **unzip** a folder.
7. **Install** a program safely (Notepad++) and **uninstall** it.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Write your speed.

---

## Part A: Turn on the light: show extensions

1. Press **Windows key + E** (File Explorer).
2. **Windows 11:** click **View** (top) → **Show** → tick **File name extensions**. Also tick **Hidden items** **[N2]**.
   **Windows 10:** click the **View** tab (top) → tick **File name extensions** and **Hidden items**.
3. Go to `Documents\BSCS\Semester-1\ICT`. Now your file shows as `my-first-file.txt`. The truth is visible.

**Keep this turned on forever.** Every programmer does.

---

## Part B: The address bar: paths for real

1. In File Explorer, go to your `ICT` folder.
2. Click once on the **empty part** of the **address bar** **[N1]** (the long bar at the top showing `> Documents > BSCS > ...`).
3. It changes into a real path like `C:\Users\YourName\Documents\BSCS\Semester-1\ICT`. **Write this path in your notebook.**
4. Now the reverse. Click the address bar, delete everything, type `C:\` and press **Enter**. You jump to the root of drive C.
5. Type `%USERPROFILE%\Documents` and press **Enter**. **[N5]** (This is a short way to say "my Documents folder".)
6. Press **Alt + ←** (Alt and the left arrow) to go **back**. Press **Alt + ↑** to go **up** one folder.

> 💭 **Pause and think:** You just travelled through the computer by typing an address, not by clicking. That is how programmers move. Clicking is like walking street by street. Typing a path is like giving the driver the full address. Which is faster when you know where you are going?

---

## Part C: Views, sorting and properties

1. Go to `C:\Windows`. (Just look. **Do not change or delete anything here.** This is the home of Windows itself.)
2. Change the **view**: Windows 11: **View** → try **Large icons**, **List**, **Details**. Windows 10: **View** tab → same options. Choose **Details**.
3. In Details view, click the column title **Name**. Files sort A to Z. Click again: Z to A.
4. Click **Date modified**: newest first. Click **Size**: biggest first. Click **Type**: grouped by type.
5. Go back to your `ICT` folder. **Right-click** `my-first-file.txt` → **Properties** **[N3]**. Write down:
   - **Type of file**
   - **Location** (the path!)
   - **Size**
   - **Created** date
6. Click **Cancel** to close.

---

## Part D: The six key moves (with shortcuts)

First, make practice files.

1. In your `ICT` folder, make a new folder: **Ctrl + Shift + N**, name it `Week-03`.
2. Open `Week-03`. Right-click → **New** → **Text Document**. Name it `apple.txt`. Make two more: `banana.txt`, `cherry.txt`.
3. Make a new folder inside `Week-03` called `fruits`.

Now the six moves:

| Move | How | Try it |
|---|---|---|
| **Select many** | Hold **Ctrl** and click each file. Or **Ctrl + A** for all | Select `apple` and `cherry` together |
| **Copy** | **Ctrl + C**, go to new place, **Ctrl + V** | Copy `apple.txt` into `fruits`. Now there are two apples |
| **Cut (move)** | **Ctrl + X**, go to new place, **Ctrl + V** | Move `banana.txt` into `fruits`. It is gone from the old place |
| **Rename** | Click once, press **F2**, type, **Enter** | Rename `cherry.txt` to `cherry-red.txt` |
| **Delete** | Click, press **Delete** | Delete `cherry-red.txt` |
| **Restore** | Open **Recycle Bin**, right-click the file → **Restore** | Get `cherry-red.txt` back |

**Copy vs Cut:** Copy = **two** copies (old place and new place). Cut = **one** copy, moved.

**Extra:** **Shift + Delete** deletes **forever**, skipping the Recycle Bin. Be very careful with it. (Don't try it on anything you care about.)

---

## Part E: Search

1. Go to `Documents`.
2. Click the **search box** (top-right of File Explorer).
3. Type `apple`. Windows searches inside `Documents` and all its sub-folders. You should find both apples.
4. Type `*.txt` and press Enter. The `*` means "anything". So this finds **every** `.txt` file in Documents. How many did you find? Write the number.

---

## Part F: Zip and unzip

1. Go to `ICT`. Right-click the folder `Week-03`.
2. **Windows 11:** **Compress to ZIP file**. **Windows 10:** **Send to** → **Compressed (zipped) folder**.
3. A new file `Week-03.zip` appears. Right-click it → **Properties** and look at the size.
4. To unzip: right-click `Week-03.zip` → **Extract All...** → **Extract**. A normal folder comes out.
5. Delete the extracted copy and the `.zip` (keep your original `Week-03`).

Zipping is how you send many files as one, for example in an email (Week 13).

---

## Part G: Install a real program (Notepad++)

**Notepad++** is a free, open-source text editor **[N4]**. It is like Notepad, but much more powerful, and many programmers use it. We will use it later for code.

1. Open your web browser. Go to the official site: **notepad-plus-plus.org**. (Check the address carefully. Fake sites copy famous names.)
2. Click **Download**, then the latest version, then the **Installer (64-bit x64)** link. (Remember from Lab 2: your system type is probably 64-bit.)
3. When the download finishes, open your **Downloads** folder. You will see a file ending in `.exe`. This time you **expected** it, and it came from the **official** site. That makes it safe.
4. Double-click it. Windows may ask "Do you want to allow this app to make changes?" → **Yes**.
5. Click **Next** / **I Agree** / **Next** / **Install**, keeping the default choices. Then **Finish**.
6. Press the **Windows key**, type `notepad++`, press **Enter**. It opens!
7. Type: `Hello! I installed my first program.` Save it (**Ctrl + S**) as `hello.txt` in `ICT\Week-03`.

**Uninstall practice (optional, but learn the steps):** Settings → **Apps** → **Installed apps** (or **Apps & features**) → find **Notepad++** → **Uninstall**. If you uninstall, install it again; we need it later.

> No internet? Skip Part G and do it at the university lab or another day. Write "Part G: to do" in your checklist.

---

## Expected result

- [ ] Extensions and hidden items are shown in File Explorer.
- [ ] Your `ICT\Week-03` folder has `apple.txt`, a `fruits` folder (with `apple.txt` and `banana.txt`), `cherry-red.txt` (restored), and `hello.txt`.
- [ ] Notepad++ is installed and opens.
- [ ] Notes in your notebook: the path to `ICT`, the properties of `my-first-file.txt`, and the number of `.txt` files found.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| I can't find "File name extensions" | Windows 11: View → Show. Windows 10: View tab, right side. Or search Windows for "File Explorer Options" → View tab → untick "Hide extensions for known file types". |
| Rename with F2 does nothing | Click the file once first so it is selected. On some laptops press **Fn + F2**. |
| "File in use" when I delete | Close the file in Notepad first. |
| I renamed and lost the `.txt` | Press F2 again and add `.txt` at the end. |
| The download is blocked | Make sure you are on **notepad-plus-plus.org**. Click the "..." on the download bar → **Keep**. |
| At the university lab I cannot install | Labs often block installing. Do Part G at home or ask the lab staff. |

---

## Lab questions

1. What is the full path to your `ICT` folder? (Copy it from the address bar.)
2. What is the difference between **Copy + Paste** and **Cut + Paste**?
3. What does `*.txt` mean in a search?
4. Why was it safe to open the Notepad++ `.exe`, but not `free-cricket-game.mp4.exe`? Give 2 reasons.
5. What happens to a file deleted with **Shift + Delete**?

## Submission

Send Afaq a screenshot (**Windows key + Shift + S**) of your `Week-03` folder in **Details** view, with extensions showing. 📸

---

## Checklist: tick when done

- [ ] Typing warm-up done.
- [ ] Extensions and hidden items turned on.
- [ ] Used the address bar to see and type paths; used Alt + ← and Alt + ↑.
- [ ] Tried all views; sorted by name, date, size, type; checked Properties.
- [ ] Did all six key moves with shortcuts.
- [ ] Searched with a word and with `*.txt`.
- [ ] Zipped and unzipped a folder.
- [ ] Installed Notepad++ from the official site (or wrote "to do").
- [ ] Answered the 5 lab questions and sent the screenshot.

## Skill tip

**Keyboard first.** Today you used Ctrl + C, X, V, A, Shift + N, F2, Alt + ←. Try to do a whole day without right-clicking for these jobs. Fast keyboard skills will make you a fast programmer.

## Study tip

**Do, then explain.** After the lab, explain to someone at home how to copy a photo to a new folder. If they can do it after your explanation, you have truly learned it.

---

## Connections: how today links to everything else

- **Day 2:** every idea (paths, extensions, installing safely) you used for real today.
- **Week 1 Lab 1 and Week 2 Lab 2:** you are building on the same `BSCS` folders and the 64-bit fact.
- **Week 14 (Safety):** fake `.exe` files and fake websites in much more depth.
- **Programming Fundamentals:** Notepad++ is your first code editor. Soon you will install **Python** the same safe way.
- **Operating Systems (Year 2):** you will learn how the OS really stores the folder tree on the disk.

## End of Chapter 13

That night Zarak turned on "File name extensions" on his cousin's computer too. They found two more masked files and deleted them. His cousin said, "How do you know all this?" Zarak shrugged. "I just turned on the light."

Then Uncle sent him a message: *"Tomorrow, I will give you the messiest computer folder you have ever seen. Let's see if you can clean it alone."*

---

## A word for you

Today you installed your first program and saw the true face of every file. Small things, but you are no longer just a "user" who clicks what he sees. You are becoming someone who **understands** what he sees. That is a real change. Feel it.

---

## Notes (hard words explained)

- **[N1] Address bar:** the long bar at the top of File Explorer that shows (and lets you type) the path of the folder you are in.
- **[N2] Hidden items:** files and folders Windows hides by default, usually because they are system files.
- **[N3] Properties:** a window that shows the details of a file: type, size, location, dates.
- **[N4] Text editor:** a program for writing plain text. Programmers write code in text editors.
- **[N5] `%USERPROFILE%`:** a short name Windows understands that means "the current user's main folder", like `C:\Users\Zarak`.
