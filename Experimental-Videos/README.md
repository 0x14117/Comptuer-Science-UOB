# Experimental: lecture videos and slides

This is a **test**. Each lecture gets a short narrated explainer video (about 2 minutes) and a slide deck. All tools are **free**: no account and no API key.

The videos sit next to each subject, in a `Videos/` folder:

```text
Semester-1/<subject>/Videos/Week-01-Day-1-<topic>/
├── video.mp4        1920×1080, narration, music, sound effects, subtitles on screen
├── captions.srt     subtitles (also captions.vtt), for YouTube or a player
├── chapters.txt     YouTube chapter times
├── cover.jpg        thumbnail
├── slides.pdf       the slides (also slides.pptx for PowerPoint, slides.md to edit)
└── source/          script.md (narration), scenes.js (drawings), video.json (settings)
```

## Order of work

Day 1 of every subject first, then Day 2 of every subject, and so on. See [the video list](../VIDEOS.md).

## How a video is made

| Part | Tool | Free? |
|---|---|---|
| Narration | [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) voice `af_heart`, runs offline | yes |
| Word timing and speech check | Whisper (`base.en`), runs offline | yes |
| Pictures and animation | [explainroo](https://github.com/vincentsch/explainroo), chalkboard look, drawn in headless Chrome | yes |
| Music and sound effects | made by explainroo itself (no copyright) | yes |
| Subtitles | from the voice timings | yes |
| Slides | [Marp](https://marp.app), theme `tools/chalk.css` | yes |
| Joining it all | FFmpeg | yes |

Steps for one lecture (scripts in `tools/`):

```bash
tools/new.sh ict-w02-d1 "Inside the Computer"     # new project
# write script.md, scenes.js and slides.md
tools/voice.sh ict-w02-d1                          # make the narration
tools/check.sh ict-w02-d1                          # layout and timing check
tools/finish.sh ict-w02-d1 <repo>/Semester-1/01-Intro-to-ICT/Videos/Week-02-Day-1-...
```

## Which skill and which voice? (survey of 111 explainer repos)

All 112 repos in the *Explainers* list of [awesome-claude-video-skills](https://github.com/zhuyansen/awesome-claude-video-skills#type-explainer) were cloned (111 worked; one link was a sub-folder, not a repo) and searched for the voice and animation tools they use. Raw results: [skills-survey.tsv](skills-survey.tsv).

**Voices used**

| Voice | Repos | Free? | Notes |
|---|---:|---|---|
| ElevenLabs | 33 | no (paid) | most natural, costs per character |
| **Kokoro** | 25 | **yes, offline** | best free voice; 54 voices; runs on a normal CPU |
| Edge-TTS | 20 | free, online | Microsoft neural voices, also **Urdu** (ur-PK); needs internet, unofficial |
| macOS `say` | 16 | yes | robotic, Mac only |
| Doubao / Volcengine | 15 | no | Chinese service |
| OpenAI TTS | 13 | no | paid |
| Qwen TTS | 12 | partly | mostly Chinese |
| Piper | 9 | yes, offline | fast but flatter than Kokoro |
| XTTS / Coqui, Chatterbox, CosyVoice, F5, IndexTTS | 2 to 7 each | yes | voice cloning; need a GPU to be quick |

**Animation engines used**

| Engine | Repos | Best for |
|---|---:|---|
| Remotion (React) | 58 | general motion graphics |
| HyperFrames (HTML) | 32 | HTML-based scenes |
| GSAP, Three.js | 31 each | web animation, 3D |
| Manim | 17 | **maths** (3Blue1Brown style): good for Calculus and Statistics later |
| Blender | 12 | 3D films |

**Choice for this course:** explainroo + Kokoro. It does voice, word timing, animation, music, subtitles and checks in one free tool, and it was the fastest in the list's own end-to-end test. Kokoro is the best free offline voice. Good next steps to try: **Manim** (`adithya-s-k/manim_skill`) for maths scenes, and **Edge-TTS** Urdu voices for hard words.
