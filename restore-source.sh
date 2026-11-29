#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
cat NovaCalc-source.zip.b64.part01 NovaCalc-source.zip.b64.part02 NovaCalc-source.zip.b64.part03 NovaCalc-source.zip.b64.part04 NovaCalc-source.zip.b64.part05 NovaCalc-source.zip.b64.part06 NovaCalc-source.zip.b64.part07fix1 NovaCalc-source.zip.b64.part07fix2a NovaCalc-source.zip.b64.part07fix2b1 NovaCalc-source.zip.b64.part07fix2b1-tail NovaCalc-source.zip.b64.part07fix2b2 NovaCalc-source.zip.b64.part07fix2-tail NovaCalc-source.zip.b64.part07fix3 NovaCalc-source.zip.b64.part07fix4 | tr -d '\r\n ' | base64 --decode > NovaCalc-Personal.zip
unzip -oq NovaCalc-Personal.zip
echo "NovaCalc source extracted to ./ai-scientific-calculator"
