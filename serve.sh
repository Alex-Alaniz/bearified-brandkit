#!/usr/bin/env bash
# Serve the ₿earified design system bundle locally — no build step.
#
# Usage:
#   ./serve.sh                # listens on $PORT (default 8765)
#   PORT=3000 ./serve.sh      # custom port
#
# Entry points once running (assuming default port):
#   http://localhost:8765/                                    Home (root index.html)
#   http://localhost:8765/project/Brand%20Kit.html            Full docs
#   http://localhost:8765/project/ui_kits/bearified-interface/ Landing UI kit
#   http://localhost:8765/project/org/                        /org Bloomberg terminal
#   http://localhost:8765/project/preview/                    Preview cards (browse via home)
set -euo pipefail

PORT="${PORT:-8765}"
DIR="$(cd "$(dirname "$0")" && pwd)"

cd "$DIR"

echo "₿earified Design System"
echo "─────────────────────────────────────"
echo "  Home          http://localhost:${PORT}/"
echo "  Docs          http://localhost:${PORT}/project/Brand%20Kit.html"
echo "  UI Kit        http://localhost:${PORT}/project/ui_kits/bearified-interface/"
echo "  /org Terminal http://localhost:${PORT}/project/org/"
echo "─────────────────────────────────────"

if command -v python3 >/dev/null 2>&1; then
  exec python3 -m http.server "$PORT"
elif command -v python >/dev/null 2>&1; then
  exec python -m http.server "$PORT"
else
  echo "error: python3 (or python) is required" >&2
  exit 1
fi
