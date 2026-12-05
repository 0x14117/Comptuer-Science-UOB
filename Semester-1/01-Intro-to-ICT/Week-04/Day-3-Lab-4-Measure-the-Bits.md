# ICT Week 4, Day 3: Lab 4: Measure the Bits: Letters, Pixels and Sounds

**Type:** Lab (hands-on practical)
**Time:** about 1 hour 45 minutes
**You need:** a Windows 10 or 11 computer (Notepad, Paint, Calculator, and Sound Recorder or Voice Recorder are all built in). A microphone or headset helps for Part D. No internet needed.

---

## Hello, scientist

Today you are a scientist, my friend. For two days I told you that a letter is 1 byte, and that a colour pixel is 3 bytes. Today you will **prove it** with experiments. A scientist makes a guess (we call it a **prediction** **[N2]**), tests it, and checks if the guess was right. Let's go.

## Yesterday, today, tomorrow

- **Day 1:** bits, bytes, 2ⁿ patterns.
- **Day 2:** ASCII, pixels, RGB, sound samples, KB/MB/GB.
- **Today:** test every one of those ideas on a real computer and measure the results.
- **Tomorrow:** practise alone with calculations and a secret code.

## Our story: Zarak's tiny picture (Chapter 18)

After school, Zarak asked Uncle, "Can I make a picture **pixel by pixel**, like the mistri placed his tiles?"

Uncle opened **Paint** on the old computer, and made the picture tiny: just 8 pixels wide and 8 pixels tall. Then he zoomed in so each pixel became a big square. "Here are your 64 tiles," he said. "Place them."

Zarak clicked square by square. Slowly, a little green tree appeared, with a brown trunk. He saved it. Then Uncle said, "Before you look at the file size, **predict** it. You know enough now."

Zarak thought: *64 pixels × 3 bytes...* "192 bytes!" he said.

They checked. The file was a little bigger: **246 bytes**. Zarak frowned. "I was wrong?"

"Almost right," said Uncle. "The extra bytes are a small label at the start of the file that says 'I am a picture, 8 by 8'. Your thinking was correct. Now you know about the label too."

> **Big question for you:** Zarak predicted 192 and got 246. Was his prediction a failure? Scientists say a wrong prediction is often more useful than a right one, because it shows you something you didn't know. When was the last time being wrong taught you something important?

---

## Lab goals

1. Prove that **1 English character = 1 byte**.
2. See that Urdu/emoji characters need **more** bytes.
3. See the **binary** of a letter using Calculator.
4. Make an 8 × 8 pixel picture and **predict** its file size.
5. Find the **RGB** values of colours.
6. Record a sound and see how size grows with time.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com**. Write your speed.

---

## Part A: One letter, one byte

1. Make a folder `ICT\Week-04\Lab-4`.
2. Open **Notepad**. Type exactly: `BUNER` (5 capital letters, nothing else, **no Enter** at the end).
3. Save it in `Lab-4` as `buner.txt`.
4. In File Explorer, right-click `buner.txt` → **Properties**. Look at **Size**.
5. **Before looking, predict:** how many bytes? Write your prediction in your notebook.
6. Check: it should say **5 bytes**. Was your prediction right?
7. Open the file again. Add a space and `PAKISTAN` so it reads `BUNER PAKISTAN`. Save. **Predict** the new size, then check.

| Text | My prediction (bytes) | Real size (bytes) |
|---|---|---|
| `BUNER` | | |
| `BUNER PAKISTAN` | | |

---

## Part B: Bigger characters: emoji and Urdu

1. Make a new Notepad file. Type `Hi`. Save as `emoji.txt` in `Lab-4`. Check the size (should be **2 bytes**).
2. Now press **Windows key + . (full stop)**. The **emoji panel** opens. Click a 😊 smile. Now the file says `Hi😊`.
3. Save and check the size. **Predict first!** (Hint from Day 2: Unicode characters can use 2 to 4 bytes.)
4. Write in your notebook: how many bytes did the one emoji add?

(Usually it adds **4 bytes**. That's why emojis make messages "heavier" than letters!)

> 💭 **Pause and think:** A smile emoji costs 4 times more storage than the letter "a". But does it carry 4 times more meaning? Sometimes a tiny face says more than a whole sentence. How do we measure the "size" of meaning?

---

## Part C: See a letter's bits with Calculator

1. Open **Calculator** (Windows key, type `calculator`).
2. Click the **☰** menu (three lines, top-left) → **Programmer**.
3. Make sure **DEC** is selected (DEC = decimal, our normal numbers). Type `65`.
4. Look at the line **BIN** (binary). It shows `0100 0001`. That is the letter **A** in bits!
5. Now type `66` (B), `90` (Z) and `97` (a). Write the BIN value for each.

| Letter | ASCII number | Binary (from Calculator) |
|---|---|---|
| A | 65 | `0100 0001` |
| B | 66 | |
| Z | 90 | |
| a | 97 | |

Next week you will learn to do this **without** Calculator, with just a pen.

---

## Part D: Make a picture pixel by pixel (Paint)

1. Open **Paint** (Windows key, type `paint`).
2. Make the picture tiny:
   - **Windows 11:** click **Image** → **Resize and skew** (or press **Ctrl + W**). Choose **Pixels**. **Untick** "Maintain aspect ratio". Set **Horizontal = 8** and **Vertical = 8**. Click **OK**.
   - **Windows 10:** **Home** → **Resize** (Ctrl + W) → same steps.
3. Zoom in as far as possible: use the **zoom slider** at the bottom-right, or press **Ctrl + Page Up** several times (up to 800%). Now each pixel is a big square.
4. Choose the **Pencil** tool, size **1 px**.
5. Draw a simple **tree**: green leaves, brown trunk (or your own design: a flag, a letter, a smiley). Click one square at a time, like the mistri.
6. **Find the RGB values:** click **Edit colours** (the rainbow circle, or the "+" next to the colour boxes). The window shows **Red**, **Green**, **Blue** numbers (0 to 255) for the colour you chose. Write down the RGB of your green and your brown.
7. **Predict the file size:** 8 × 8 = 64 pixels, × 3 bytes = **192 bytes**, plus a small label (header) **[N1]**. Write your prediction.
8. **File → Save as → BMP picture**. In the "Save as type" box choose **24-bit Bitmap**. Save as `tree.bmp` in `Lab-4`.
9. Check the size in **Properties**. (It should be **246 bytes**: 192 for the pixels + 54 for the header.)
10. Now **File → Save as → PNG picture**. Save as `tree.png`. Check its size. Is it bigger or smaller than the BMP? That is **compression** at work!

| File | My prediction | Real size |
|---|---|---|
| tree.bmp | | |
| tree.png | (bigger or smaller?) | |

---

## Part E: Record a sound

1. Open **Sound Recorder** (Windows 11) or **Voice Recorder** (Windows 10): Windows key, type `recorder`.
2. Click the **record** button. Say: *"My name is ___. I am studying Computer Science."* Record for about **5 seconds**. Stop.
3. Record a second one of about **10 seconds**.
4. Find the files: right-click a recording → **Show in folder** (or **Open file location**). They are usually in `Documents\Sound Recordings`.
5. Check the size of each. Write them down.
6. Question: did the 10-second recording take about **twice** the space of the 5-second one? Why? (Think: samples per second.)

> No microphone? Skip Part E. Write "Part E: to do".

---

## Part F: Units on your own disk

1. Open **This PC**. Look at drive C:. Write the total size and free space in **GB**.
2. Convert the free space into **MB** (× 1024).
3. If one recording from Part E is about the size you measured, how many such recordings could fit in your free space? Show your working.

---

## Expected result

- [ ] `Lab-4` folder with `buner.txt`, `emoji.txt`, `tree.bmp`, `tree.png` (and recordings if you had a mic).
- [ ] All prediction tables filled in your notebook (predictions **and** real results).
- [ ] RGB values of 2 colours written down.
- [ ] The Part F calculation with working.

---

## If something goes wrong

| Problem | What to do |
|---|---|
| `buner.txt` shows 6 or 7 bytes, not 5 | You probably pressed Enter at the end (Enter adds 1 or 2 bytes). Delete the empty line and save again. Or your Notepad saved with a special start mark; check that "UTF-8" (not "UTF-8 with BOM") is chosen in the Save As window. |
| Properties says "Size: 5 bytes" and "Size on disk **[N3]**: 4.00 KB" | Both are correct! The disk stores files in blocks of 4 KB, so even a tiny file "uses" one block. Write down **Size**, not "Size on disk". |
| I can't find Programmer mode | Calculator → ☰ menu (top-left). If it is very old Calculator: **View → Programmer**. |
| Paint will not go to 8 × 8 | Make sure you chose **Pixels**, not Percentage, and unticked "Maintain aspect ratio". |
| My BMP is not 246 bytes | Check you chose **24-bit Bitmap** and the image is exactly 8 × 8 (shown at the bottom of Paint). |
| No Sound Recorder | Search the Microsoft Store for "Sound Recorder" (free, by Microsoft), or skip Part E. |

---

## Lab questions

1. How many bytes was `BUNER`? Does that prove 1 character = 1 byte? Explain.
2. How many bytes did one emoji add? Why more than an English letter?
3. Why was `tree.bmp` 246 bytes and not 192?
4. Which was smaller, `tree.bmp` or `tree.png`? What is the word for this?
5. Why does a longer recording make a bigger file?

## Submission

Send Afaq a screenshot of your zoomed-in **8 × 8 picture** in Paint, and a photo of your **prediction tables**. 📸

---

## Checklist: tick when done

- [ ] Typing warm-up done.
- [ ] Part A: proved 1 letter = 1 byte, with predictions.
- [ ] Part B: measured the emoji.
- [ ] Part C: found binary of 4 letters in Calculator.
- [ ] Part D: made an 8 × 8 picture, found RGB, predicted and checked BMP and PNG sizes.
- [ ] Part E: recorded and compared two sounds (or "to do").
- [ ] Part F: unit calculation with working.
- [ ] Answered the 5 lab questions and sent the screenshot.

## Skill tip

**Predict, then check.** Today you wrote a prediction before every measurement. Keep doing this in programming: before you run your code, say what you expect it to print. When the result surprises you, you have found either a bug or a lesson. Both are valuable.

## Study tip

**Keep a "surprises" list.** On the last page of your notebook, write every time a result surprised you today (like 246 instead of 192). Surprises are where your understanding grows. Review this list before exams.

---

## Connections: how today links to everything else

- **Day 1 and 2:** every number you predicted came from those lectures.
- **Week 3:** you used Properties, extensions (`.bmp`, `.png`, `.txt`) and folders again.
- **Week 5 (next):** you will convert 65 into `01000001` by hand.
- **Programming Fundamentals:** "predict, then check" is exactly how you will test programs.
- **Computer Graphics (elective):** you will write programs that draw pixels, just like you did by hand today.

## End of Chapter 18

Zarak printed his tiny tree picture. On paper it was smaller than a fingernail. He gave it to Baba anyway.

Baba held it close to his eyes and laughed. "A tree of 64 tiles. Your mistri would be proud." Then he looked out at the real chinar tree outside, its thousands of leaves moving in the wind. "How many tiles would you need to make **that** tree?"

Zarak looked at the real tree for a long time. "Maybe... millions," he said. "And it moves. The machine can only copy it. It can never **be** it."

Baba smiled. "Now you are thinking."

---

## A word for you

Today you did real science: predict, test, measure, and learn from the difference. You also made your first digital image, tile by tile. Every video game, every animation, every photo app in the world is built on what you did today, just with millions more pixels. You have touched the foundation. Be proud.

---

## Notes (hard words explained)

- **[N1] Header:** a small block of information at the very start of a file that describes it (for example, "this is a picture, 8 pixels wide, 8 tall, 24 bits per pixel").
- **[N2] Prediction:** a careful guess about what will happen, made before you test it.
- **[N3] Size on disk:** the space a file really takes on the disk. Disks store data in blocks (often 4 KB), so even a 5-byte file takes one full block.
