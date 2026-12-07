#!/usr/bin/env bash
# finish.sh <project-name> <dest-folder>: render, verify, build slides, copy into the repo.
set -euo pipefail
NAME=$1; DEST=$2
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1 CHROME_PATH=/usr/bin/google-chrome
P=/home/user/cs-explainer/videos/$NAME
cd /home/user/cs-explainer
npx --yes explainroo render videos/$NAME --workers 4 2>&1 | tail -2
npx --yes explainroo verify videos/$NAME 2>&1 | tail -6
mkdir -p "$DEST/source"
cd "$P"
npx --yes @marp-team/marp-cli slides.md --theme-set /home/user/cs-explainer/tools/chalk.css --pdf --allow-local-files -o "$DEST/slides.pdf" 2>&1 | grep -v WARN | tail -1
npx --yes @marp-team/marp-cli slides.md --theme-set /home/user/cs-explainer/tools/chalk.css --pptx --allow-local-files -o "$DEST/slides.pptx" 2>&1 | grep -v WARN | tail -1
cp out/video.mp4 "$DEST/video.mp4"; cp out/video.srt "$DEST/captions.srt"; cp out/video.vtt "$DEST/captions.vtt"
cp out/video.chapters.txt "$DEST/chapters.txt"; cp out/video.cover.jpg "$DEST/cover.jpg"
cp slides.md "$DEST/slides.md"; cp script.md scenes.js video.json "$DEST/source/"
ls -la "$DEST"
