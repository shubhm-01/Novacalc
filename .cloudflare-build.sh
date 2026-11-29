#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
bash ./restore-source.sh

# Keep the repository's root Pages middleware and API adapters.
# Copy only the shared Worker module from the restored source archive.
rm -rf ./worker
cp -R ./ai-scientific-calculator/worker ./worker

cd ./ai-scientific-calculator
npm install --no-audit --no-fund
npm run build
