#!/bin/bash
# Convenience runner — double-click in Finder to run the full suite.
# Firefox + Edge in parallel. Safe to delete; it's just a launcher for `npm test`.
cd "$(dirname "$0")" || exit 1
echo "============================================"
echo "  SauceDemo WDIO + Cucumber — Full run"
echo "  $(pwd)"
echo "============================================"
if [ ! -d node_modules ]; then
  echo "node_modules missing — running npm install..."
  npm install || { echo "npm install FAILED"; read -r -p "Press Enter to close..."; exit 1; }
fi
npm test
echo ""
echo "============================================"
echo "  Run finished. Review the results above."
echo "============================================"
read -r -p "Press Enter to close this window..."
