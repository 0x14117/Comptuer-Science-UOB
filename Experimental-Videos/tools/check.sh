#!/usr/bin/env bash
export NODE_USE_ENV_PROXY=1 NODE_EXTRA_CA_CERTS=/root/.ccr/ca-bundle.crt NODE_NO_WARNINGS=1
cd /home/user/cs-explainer
npx --yes explainroo check videos/$1 2>&1 | grep -v "captions already carry\|^HINT  : .*nearly matched" | tail -40
