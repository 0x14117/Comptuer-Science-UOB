#!/usr/bin/env bash
# publish.sh <project> <dest>: build slides and copy a rendered video into the repo.
set -uo pipefail
NAME=$1; DEST=$2
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1 CHROME_PATH=/usr/bin/google-chrome
P=/home/user/cs-explainer/videos/$NAME
mkdir -p "$DEST/source"; cd "$P"
for f in pdf pptx; do timeout 300 npx --yes @marp-team/marp-cli slides.md --theme-set /home/user/cs-explainer/tools/chalk.css --$f --allow-local-files --no-stdin -o "$DEST/slides.$f" < /dev/null 2>&1 | grep -v WARN | tail -1; done
cp out/video.srt "$DEST/captions.srt"; cp out/video.vtt "$DEST/captions.vtt"
cp out/video.chapters.txt "$DEST/chapters.txt"; cp out/video.cover.jpg "$DEST/cover.jpg"
cp slides.md "$DEST/slides.md"; cp out/video.mp4 "$DEST/video.mp4"
cp script.md scenes.js video.json "$DEST/source/"
echo "published $NAME"
