#!/usr/bin/env bash
# slides.sh <project> <dest>
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1 CHROME_PATH=/usr/bin/google-chrome
cd /home/user/cs-explainer/videos/$1
for f in pdf pptx; do npx --yes @marp-team/marp-cli slides.md --theme-set /home/user/cs-explainer/tools/chalk.css --$f --allow-local-files --no-stdin -o "$2/slides.$f" < /dev/null 2>&1 | grep -v WARN | tail -1; done
cp slides.md "$2/slides.md"
