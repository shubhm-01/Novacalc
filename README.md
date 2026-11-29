# NovaCalc — Personal AI Scientific Calculator

Mobile-first, dark-mode scientific calculator with natural-language AI input, voice entry, step-by-step solutions, calculation history and advanced symbolic maths.

## Restore the source code

The source archive is split into seven Base64 text files to fit GitHub's file upload limits. Clone this repository, then run one command:

- Linux/macOS: `bash restore-source.sh`
- Windows PowerShell: `powershell -ExecutionPolicy Bypass -File .\\restore-source.ps1`

The archive is extracted into `ai-scientific-calculator/`.

## Local quick start

Requirements: Node.js 20.19+.

```bash
cd ai-scientific-calculator
npm install
# Create .dev.vars with your local secrets (never commit it):
# GROQ_API_KEY=your_groq_api_key
# GROQ_MODEL=openai/gpt-oss-20b
# APP_PASSCODE=your_private_passcode
npm run dev:all
```

Open http://localhost:5173.

Groq API key: https://console.groq.com/keys

## Cloudflare Pages deployment

This repository includes `.cloudflare-build.sh` which restores the source archive, copies the Pages Functions adapters into the Pages project root and builds the Vite app.

Configure a Cloudflare Pages project with:

| Setting | Value |
|---|---|
| Git repository | `shubhm-01/Novacalc` |
| Production branch | `main` |
| Framework preset | None |
| Root directory | `/` |
| Build command | `bash .cloudflare-build.sh` |
| Build output directory | `ai-scientific-calculator/dist` |

In Cloudflare Pages → Settings → Environment variables, add these in **Production** (and Preview only if needed):

- `GROQ_API_KEY`: Secret — your Groq API key.
- `APP_PASSCODE`: Secret — a private passcode you choose.
- `GROQ_MODEL`: Plain text — `openai/gpt-oss-20b`.

Never put API keys in GitHub source files or share them in chat.

## Personal-use privacy

The repository currently needs to be changed to **Private** in GitHub Settings → General → Danger Zone → Change repository visibility. A public repository exposes its source files.

The Pages URL is also public by default. The app passcode protects the AI API route, not the static website assets. For full website privacy, protect a domain you control with Cloudflare Access.

## Included features

- Scientific calculations: natural/common logarithms, trigonometry, powers, roots and more (Math.js).
- Advanced symbolic maths: equation solving, differentiation and integration (Nerdamer).
- Groq AI question interpretation in Hindi, English and Hinglish.
- Voice input, step-by-step results and local calculation history.
- Installable PWA with a mobile-first dark interface.
