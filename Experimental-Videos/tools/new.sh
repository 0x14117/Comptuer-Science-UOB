#!/usr/bin/env bash
# new.sh <project-name> <title>
set -euo pipefail
export NODE_NO_WARNINGS=1
cd /home/user/cs-explainer
npx --yes explainroo init videos/$1 --theme chalk --size 16:9 --title "$2" >/dev/null
python3 - "$1" <<'PY'
import json,sys;p=f'videos/{sys.argv[1]}/video.json';d=json.load(open(p))
d.update(captions=True,watermark=False,music={"volume":0.35});json.dump(d,open(p,'w'),indent=2)
PY
echo created videos/$1
