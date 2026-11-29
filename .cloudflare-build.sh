#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
bash ./restore-source.sh
# Pages Functions must be at the Pages project root. These adapters delegate
# /api routes to the same validated Worker handler included in the source bundle.
rm -rf ./functions ./worker
cp -R ./ai-scientific-calculator/functions ./functions
cp -R ./ai-scientific-calculator/worker ./worker
cd ./ai-scientific-calculator
npm install --no-audit --no-fund
npm run build
