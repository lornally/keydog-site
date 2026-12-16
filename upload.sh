#!/bin/bash
# 改完 content.md 后运行: ./upload.sh [提交说明]
# 生成 index.html -> 提交 -> 推送，GitHub Pages 自动部署
set -euo pipefail
cd "$(dirname "$0")"

node build.mjs

FILES="content.md index.template.html build.mjs index.html upload.sh README.md assets .github"
if [ -n "$(git status --porcelain -- $FILES)" ]; then
  # git add $FILES
  git add -A
  git commit -m "${1:-更新官网}" #-- $FILES
fi

git push
