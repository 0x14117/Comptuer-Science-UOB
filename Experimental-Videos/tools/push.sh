#!/usr/bin/env bash
# push.sh "<message>": rebuild the index, commit everything finished, push.
set -e
cd /home/user/Comptuer-Science-UOB
python3 Experimental-Videos/tools/index.py
git add -A VIDEOS.md Experimental-Videos Semester-1/*/Videos
git commit -q -m "$1

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
Claude-Session: https://claude.ai/code/session_01KUa9st4GtcW7mDVy2CZUKC" || { echo "nothing to commit"; exit 0; }
for i in 1 2 3 4; do git -c push.negotiate=true push -q origin semester-1-start && break || sleep $((i*4)); done
git log --oneline -1
