#!/usr/bin/env bash
set -euo pipefail
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1
cd /home/user/cs-explainer
npx --yes explainroo voice videos/$1 2>&1 | grep -A40 "^[a-z0-9-]* *[0-9.]* s of narration (" | grep -v "^voice scene" | tail -25
