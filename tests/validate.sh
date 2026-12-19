#!/bin/sh
# 在仓库根目录运行。独立验证与 Pages 发布使用同一组检查。
set -eu
python3 -I tests/check.py
python3 -I scripts/build-style-poster.py --check
python3 -I scripts/build-style-samples.py --check
python3 -I tests/profiles.py
node --check showcase/discovery.js
node --check showcase/gallery.js
cmp LICENSE skills/wild-designer/LICENSE
