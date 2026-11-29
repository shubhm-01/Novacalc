# NovaCalc — Personal AI Scientific Calculator

Mobile-first, dark-mode scientific calculator with natural-language AI input, voice entry, worked steps, calculation history and symbolic algebra.

## Source bundle

Download **[NovaCalc-Personal.zip](./NovaCalc-Personal.zip)** and extract it. The complete Vite + React + TypeScript project is inside the `ai-scientific-calculator/` folder.

## Quick start

Requirements: Node.js 20.19+.

```bash
cd ai-scientific-calculator
npm install
cp .env.example .env
# For local Worker secrets, create .dev.vars (never commit it):
# GROQ_API_KEY=...
# APP_PASSCODE=...
npm run dev:all
```

Open http://localhost:5173.

## Deploy

See [QUICKSTART-HI.md](https://github.com/shubhm-01/Novacalc/blob/main/QUICKSTART-HI.md) inside the extracted source bundle for the full Hindi guide. The project uses Cloudflare Workers static assets and the Groq API. Keep API keys in Cloudflare Worker secrets, never in source code.

## Privacy

This repository is intended for personal use. Its current GitHub visibility should be changed to **Private** in Settings → General → Danger Zone if you do not want the source bundle to be publicly accessible. The app's optional passcode protects the AI endpoint; it does not hide static app files by itself.

## Included

- Scientific calculations with Math.js
- Algebra, equation solving, differentiation and integration with Nerdamer
- Groq AI question interpretation (Hindi / English / Hinglish)
- Browser speech recognition, step-by-step results and local history
- Installable PWA / mobile-first dark interface
