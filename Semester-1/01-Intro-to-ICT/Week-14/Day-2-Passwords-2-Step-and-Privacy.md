# ICT Week 14, Day 2: Strong Locks: Passwords, 2-Step Login and Privacy

**Type:** Lecture 2 (with hands-on parts)
**Time:** about 1 hour 30 minutes
**You need:** a computer with internet, your phone, notebook

---

## Welcome back

Yesterday you met the thieves and their tricks. Today you build the **locks**: passwords that are hard to guess and easy to remember, a **second lock** that works even if your password is stolen, safe habits for Wi-Fi and phones, and the privacy settings that decide who sees your life. Tomorrow in the lab, you'll put these locks on your real accounts.

## Yesterday, today, tomorrow

- **Yesterday:** phishing, social engineering, OTP codes, malware, what to do if tricked.
- **Today:** **strong passwords**, **password managers**, **2-step verification**, **screen locks**, **public Wi-Fi**, **privacy**, and backups against ransomware.
- **Tomorrow:** Lab 14: your safety checklist, and 2-step login on your real accounts.

## Our story: Uncle's password (Chapter 67)

After Ghani Lala went home, Zarak turned to Uncle. "Chacha, what is your Gmail password?"

Uncle hesitated. "Why do you want to know?"

"I don't want to know it. I want to know if it's **strong**. Just tell me: what kind of password is it?"

Uncle looked a little embarrassed. "It's my shop's phone number."

"And your Facebook?"

"The same."

"And the computer?"

"The same. And the Wi-Fi." He shrugged. "One number, easy to remember. Everyone in the bazaar knows it. It's on my sign!"

Zarak didn't know whether to laugh or cry. "Chacha, your password is written on a sign above your shop. In big red letters."

> **Big question for you:** Uncle chose convenience: one easy password for everything. Security is often a trade between **easy** and **safe**. A house with no lock is easy to enter for you, and for everyone else. Where in your life do you choose easy over safe? Is it always wrong? How do you decide how much safety something deserves?

---

## Today's goals

1. Explain how passwords are **cracked**, and what makes one **strong**.
2. Make a strong, memorable **passphrase**.
3. Explain why you should **never reuse** passwords, and how a **password manager** helps.
4. Explain **2-step verification** and its kinds, and why **backup codes** matter.
5. Use safe habits: **screen locks**, **updates**, **public Wi-Fi**, **privacy settings**, and **backups**.

---

## Step 0: Typing warm-up (15 minutes)

**keybr.com** 10 minutes. Then practise typing a long passphrase (an **example**, not a real one!) 5 times without mistakes: `Mountain-Tea-Bicycle-Buner-47`. Long passwords are easy when your typing is good.

---

## Part 1: How passwords are broken

Attackers break passwords in a few ways:

| Way | How it works | Beaten by |
|---|---|---|
| **Guessing** | they try your name, birthday, phone number, `123456`, `password`, `pakistan123` | not using personal information |
| **Dictionary attack** | a program tries **millions** of common words and passwords per second | long passphrases with unusual words |
| **Brute force** **[N1]** | a program tries **every** combination: aaaa, aaab, aaac... | **length** |
| **Stealing from a website** | a website you used gets hacked; the list of emails and passwords leaks | **a different password for every site** |
| **Phishing** | you type it into a fake page (yesterday) | checking the address, and **2-step verification** |

### Why length beats everything

Each character you add **multiplies** the number of possible passwords. Remember 2ⁿ from Week 4? Same idea.

| Password | Kinds of characters | Roughly how many combinations |
|---|---|---|
| `4729` (4 digits) | 10 | 10⁴ = 10,000. A computer tries these in a **blink**. |
| `buner` (5 small letters) | 26 | 26⁵ ≈ 12 million. **Under a second.** |
| `Buner@12` (8 mixed) | about 94 | 94⁸ ≈ 6 thousand trillion. Hours to days for a strong computer. |
| `mountain-tea-bicycle-river` (4 random words) | huge | far too many to try. **Many lifetimes.** |

(The exact times depend on the attacker's computer, but the pattern is always the same: **longer is much, much stronger**.)

> 💭 **Pause and think:** `Buner@12` *looks* complicated, but it's short and has a common pattern (a word, a symbol, a number). `mountain-tea-bicycle-river` *looks* simple, but it's long and random. Things that look strong aren't always strong. Where else does "looks strong" fool us?

---

## Part 2: Making a strong password

### The passphrase method

A **passphrase** **[N2]** is several **random** words joined together. Long, strong, and easy to remember with a picture in your head.

1. Choose **4 random, unrelated words**. Not a famous sentence or song. For example: `window`, `camel`, `orange`, `cricket`.
2. Join them with a symbol, and add a number somewhere: `Window-Camel-Orange-Cricket-38`.
3. Make a **silly picture** in your mind: *a camel eating an orange, playing cricket through a window*. You'll never forget it.

### Rules for every password

- **Long:** 12 characters at least; 16+ is better.
- **No personal information:** not your name, family names, birthday, phone number, CNIC, village, or cricket team.
- **Not common:** not `123456`, `password`, `qwerty`, `pakistan`, `allah123`, `786786`.
- **Unique:** **a different password for every important account**.
- **Secret:** never shared, never written on the screen or a sticker on the laptop.

### Never reuse passwords

If you use the **same** password everywhere, and **one** small website you once used gets hacked, attackers try that email and password on Gmail, Facebook, your bank... This is called **credential stuffing** **[N3]**. One leak opens **every** door. Like Uncle's phone number.

### Password managers

But how can a person remember 20 different long passwords? You don't have to. A **password manager** **[N4]** is a safe app that remembers them **for** you, locked by **one** strong master password.

- **Google Password Manager** is built into Chrome and Android (passwords.google.com).
- **Bitwarden** is free, open-source and works on every device.
- It can also **create** strong random passwords for you, and warn you about reused or leaked ones.

You remember **one** great passphrase. The manager remembers the rest.

---

## Part 3: 2-step verification

Even a great password can be stolen (phishing, a leak, spyware). **2-step verification** **[N5]** (also called **2FA**, two-factor authentication) adds a **second lock**:

1. Something you **know**: your password.
2. Something you **have**: your phone (or a security key).

To log in from a new device, you need **both**. A thief with only your password is stuck at the second door.

### Kinds of second step

| Kind | How | Safety |
|---|---|---|
| **SMS code** | a 6-digit code by text message | good (much better than nothing), but SIM cards can be stolen or copied |
| **Authenticator app** | an app (Google Authenticator, Microsoft Authenticator) shows a new 6-digit code every 30 seconds | better |
| **Phone prompt** | your phone shows "Is it you trying to sign in?" → **Yes / No** | good and easy |
| **Security key** | a small USB device you touch | best (used by many professionals) |

### Backup codes

When you turn on 2-step verification, the site gives you **backup codes** **[N6]**: about 8 to 10 one-time codes. If you lose your phone, these codes let you in. **Print them or write them down**, and keep them somewhere safe at home (Baba's bag!). Not in a photo on the same phone.

### WhatsApp

WhatsApp has its own **two-step verification**: a **6-digit PIN** you choose. **Settings → Account → Two-step verification → Turn on.** Then even if a thief gets your SMS code (like Ghani Lala's), they also need your PIN. Turn it on for every person in your family.

> **Remember yesterday's golden rule:** 2-step verification protects you **only if you never give the code to anyone**. Ghani Lala's thief didn't break the lock. He asked Ghani Lala to open it.

---

## Part 4: Safe habits

### Lock your devices

- **Phone:** a **PIN** (6 digits or more), a pattern that isn't an "L" or "Z", or a fingerprint. Not "none". A lost phone without a lock is an open diary, a wallet and all your accounts.
- **Computer:** a password on your Windows account. Press **Windows + L** to lock it whenever you walk away, even for one minute, especially in the lab.

### Updates

Updates fix **security holes** **[N7]** that attackers already know about. Turn on automatic updates for Windows, your phone and your apps. That annoying "Restart to update" message is a locksmith knocking.

### Public Wi-Fi

Free Wi-Fi at a café, bus station or hotel is **shared with strangers**.

- **OK:** reading news, watching videos, sites with **HTTPS**.
- **Avoid:** banking, entering important passwords, or anything secret. Use your **mobile data** for those.
- **Beware** of fake networks with friendly names like `Free_Airport_WiFi`. Ask the staff for the real name.
- At home: a **strong Wi-Fi password** (not the shop's phone number, Uncle!), and change the router's admin password from the default.

### Privacy: who can see what

**Privacy** **[N8]** means control over **who** sees your information.

- On **Facebook, Instagram, TikTok**: check **Settings → Privacy**. Who can see your posts, your friends list, your phone number?
- **Don't share:** your CNIC photo, home address, phone number, bank details, travel plans ("whole family going to Karachi for a week!" tells thieves your house is empty), or photos of tickets and documents with codes on them.
- **Apps' permissions:** does a torch app need your **contacts** and **location**? No. Settings → Apps → Permissions: turn off what doesn't make sense.
- **Think before posting:** what goes online can stay forever (remember your GitHub username choice).

### Backups: the answer to ransomware

Week 13's **3-2-1 rule** is also a **security** tool. If ransomware locks your files, you don't pay: you wipe the computer and **restore** from your backup. One backup should be **disconnected** (like a USB stick in a drawer), so ransomware can't reach it.

---

## Summary (read twice)

- Passwords are broken by guessing, dictionaries, brute force, leaks and phishing.
- **Length** is the strongest protection. Use a **passphrase**: 4 random words + symbol + number.
- **No personal info, nothing common, never reuse.** A **password manager** remembers them for you.
- **2-step verification** = something you know + something you have. Save your **backup codes**. Turn on **WhatsApp two-step PIN**.
- **Lock** your phone and computer (**Windows + L**). **Update** everything.
- Public Wi-Fi: no banking or secrets. Check **privacy settings** and **app permissions**.
- **Backups**, with one disconnected copy, defeat ransomware.

---

## Checklist: tick when done

- [ ] 15 minutes typing, including a long example passphrase.
- [ ] Can explain why length beats complexity, using the table.
- [ ] Made a passphrase **in my head** (not written here!) for my most important account.
- [ ] Counted how many of my accounts share the same password.
- [ ] Can explain 2-step verification and the 4 kinds of second step.
- [ ] Know what backup codes are and where I'll keep them.
- [ ] My phone has a screen lock; I tried **Windows + L**.
- [ ] Checked the app permissions of 3 apps on my phone.
- [ ] Revision questions answered. [N] words in my word book.

## Skill tip

**Check if your email was in a leak.** The website **haveibeenpwned.com** (run by a well-known security researcher) lets you type your email address and see if it appeared in known website leaks. If it did, change the password for that site, and anywhere you used the same one. Typing your **email** there is safe; never type a **password** into any checking site.

## Study tip

**Security is a habit, not a one-time job.** Put a line in your timetable for the first day of every month: "Security check: updates, backup, any strange logins?" Ten minutes a month keeps your digital life safe for years.

---

## Revision questions

1. Why is `mountain-tea-bicycle-river` stronger than `Buner@12`?
2. Give 4 things that should **never** be in a password.
3. What is credential stuffing? How does using different passwords stop it?
4. What does a password manager do? Name one.
5. Explain 2-step verification in your own words. Why does it help even if your password is stolen?
6. What should and shouldn't you do on public Wi-Fi?

## Homework

1. On your phone, check: does it have a screen lock? Is WhatsApp two-step verification on? Are automatic updates on? Fix anything that's missing.
2. Look at your social media privacy settings. Write down: who can see your posts, your phone number and your friends list? Change anything that is "Public" but shouldn't be.

---

## Connections: how today links to everything else

- **Week 4:** 2ⁿ: each extra bit or character multiplies the possibilities.
- **Week 12:** HTTPS and public Wi-Fi; your router's admin page.
- **Week 13:** your Gmail, Drive and GitHub accounts, and 3-2-1 backups.
- **Tomorrow:** Lab 14: turn on 2-step verification for real, and make your safety checklist.
- **Discrete Mathematics (Semester 2):** counting combinations, the maths behind password strength.
- **Information Security (later years):** encryption, hashing, and how passwords are really stored.

## End of Chapter 67

That evening, Uncle sat with a pen and paper while Zarak explained passphrases.

"Four random words," Zarak said. "And make a funny picture."

Uncle thought for a long time. Then, smiling to himself, he wrote something, folded the paper, and refused to show it.

"What's the picture, Chacha?"

"A goat," Uncle said, "wearing Ghani Lala's silk, riding a power bank, through the Mardan bazaar." He laughed until his eyes were wet. "Nobody in the world will guess **that**."

Then, with Zarak's help, he changed his Gmail password, turned on 2-step verification, and printed the backup codes. They went into Baba's bag, next to the paper with Zarak's password, and the stones, and the money.

"Baba's bag," Uncle said, "is becoming the bank of this family."

---

## A word for you before you sleep

Today you learned to build locks that thieves can't open, and how to stay safe even when one lock fails. Good security isn't about being afraid. It's about being prepared, so you can use the internet with confidence. Tonight, make your passphrase picture. Make it silly. Silly pictures are the hardest to forget.

---

## Notes (hard words explained)

- **[N1] Brute force:** trying every possible combination of characters until the right password is found.
- **[N2] Passphrase:** a password made of several words, usually long and easy to remember.
- **[N3] Credential stuffing:** when attackers take emails and passwords leaked from one website and try them on many other websites.
- **[N4] Password manager:** an app that safely stores all your passwords behind one master password, and can create strong ones.
- **[N5] 2-step verification (2FA):** a second check after your password, usually a code or prompt on your phone, before you can log in.
- **[N6] Backup codes:** one-time codes given when you turn on 2-step verification, used to log in if you lose your phone.
- **[N7] Security hole (vulnerability):** a mistake in software that attackers can use to break in. Updates fix them.
- **[N8] Privacy:** your right and ability to control who can see and use information about you.
