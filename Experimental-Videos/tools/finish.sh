#!/usr/bin/env bash
# finish.sh <project> <dest>: render, verify, then publish into the repo.
/home/user/cs-explainer/tools/render.sh "$1"
/home/user/cs-explainer/tools/publish.sh "$1" "$2"
