# NovaCalc — Quick start (Hindi)

## 1. Source code restore

Repository mein source bundle 7 text parts mein stored hai. Clone/download ke baad:
- Linux/macOS: `bash restore-source.sh`
- Windows PowerShell: `powershell -ExecutionPolicy Bypass -File .\restore-source.ps1`

Isse `ai-scientific-calculator/` folder banega.

## 2. Local setup

Node.js 20.19+ install karo, phir:

```bash
cd ai-scientific-calculator
npm install
```

Project ke andar `.dev.vars` file banao (isko GitHub par commit mat karna):

```dotenv
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
APP_PASSCODE=your_private_passcode
```

Groq key: https://console.groq.com/keys

Development:

```bash
npm run dev:all
```

App: http://localhost:5173

## 3. Cloudflare Pages

Project build script repository root mein `.cloudflare-build.sh` hai. Pages project settings:
- Framework preset: None
- Root directory: `/`
- Build command: `bash .cloudflare-build.sh`
- Build output directory: `ai-scientific-calculator/dist`
- Production branch: `main`

Pages Functions API adapters root par build ke dauran copy hote hain.

Cloudflare Pages → NovaCalc → Settings → Environment variables mein **Production** aur **Preview** dono environments ke liye:
- `GROQ_API_KEY`: Secret (apni Groq API key)
- `APP_PASSCODE`: Secret (apna personal passcode)
- `GROQ_MODEL`: Plain text `openai/gpt-oss-20b`

Secrets ko GitHub source files mein kabhi mat daalna. Groq key ko chat mein share karne ki zaroorat nahi hai.

## 4. Personal privacy

Repo ko GitHub Settings → General → Danger Zone → Change repository visibility → Private se private karo. Public repo ke source files sabko dikhte hain. Pages URL bhi default mein public hota hai; full site privacy ke liye apne domain par Cloudflare Access policy lagao. App passcode sirf AI endpoint ko protect karta hai, website ke static files ko nahi.
