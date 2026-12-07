#!/usr/bin/env bash
# render.sh <project>: render the final video and verify it.
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1
cd /home/user/cs-explainer
npx --yes explainroo render videos/$1 --workers 4 < /dev/null 2>&1 | tail -1
npx --yes explainroo verify videos/$1 < /dev/null 2>&1 | grep -E "^/|understood|passed|failed|WARN|ERROR" | cut -c1-300
