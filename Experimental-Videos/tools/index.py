#!/usr/bin/env python3
"""Rebuild VIDEOS.md and each subject's Videos/README.md from the folders on disk."""
import os, re, glob
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
def dur(srt):
    t = re.findall(r'--> (\d+):(\d+):(\d+)', open(srt).read())
    if not t: return ''
    h, m, s = map(int, t[-1]); s += h * 3600 + m * 60
    return f'{s // 60}:{s % 60:02d}'
rows = []
for sub in sorted(glob.glob(f'{ROOT}/Semester-*/*/Videos')):
    subject = os.path.basename(os.path.dirname(sub))
    lines = [f'# Videos: {subject}', '', 'Narrated explainer videos and slides, made with free tools. See [Experimental-Videos](../../../Experimental-Videos/).', '',
             '| Lecture | Video | Slides | Subtitles | Length |', '|---|---|---|---|---|']
    for d in sorted(glob.glob(f'{sub}/Week-*')):
        if not os.path.exists(f'{d}/video.mp4'): continue
        n = os.path.basename(d); name = n.replace('-', ' ')
        L = dur(f'{d}/captions.srt') if os.path.exists(f'{d}/captions.srt') else ''
        lines.append(f'| {name} | [video.mp4]({n}/video.mp4) | [PDF]({n}/slides.pdf) · [PPTX]({n}/slides.pptx) | [SRT]({n}/captions.srt) | {L} |')
        rel = os.path.relpath(d, ROOT)
        m = re.match(r'Week-(\d+)-Day-(\d+)', n)
        rows.append((int(m.group(1)), int(m.group(2)), subject, name, rel, L))
    open(f'{sub}/README.md', 'w').write('\n'.join(lines) + '\n')
out = ['# Lecture videos', '', 'Day 1 of every subject first, then Day 2, and so on. How they are made: [Experimental-Videos](Experimental-Videos/).', '',
       '| Week | Day | Subject | Lecture | Video | Slides | Length |', '|---|---|---|---|---|---|---|']
for w, dd, subject, name, rel, L in sorted(rows):
    out.append(f'| {w} | {dd} | {subject} | {name} | [video]({rel}/video.mp4) | [PDF]({rel}/slides.pdf) | {L} |')
open(f'{ROOT}/VIDEOS.md', 'w').write('\n'.join(out) + '\n')
print(f'{len(rows)} videos indexed')
