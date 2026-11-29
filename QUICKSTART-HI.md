# NovaCalc — Quick start (Hindi)

## 1. Source code restore

Repository mein source bundle Base64 ke chhote parts mein stored hai. Clone/download ke baad:

- Linux/macOS: `bash restore-source.sh`
- Windows PowerShell: `powershell -ExecutionPolicy Bypass -File .\\restore-source.ps1`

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

## 3. Live Cloudflare Pages

Tumhara Pages project already create aur GitHub se link hai:

- URL: https://novacalc-3iu.pages.dev
- Project: `novacalc`
- Branch: `main`
- Build command: `bash .cloudflare-build.sh`
- Output directory: `ai-scientific-calculator/dist`

Cloudflare Pages → NovaCalc → Settings → Environment variables → Production:

- `APP_PASSCODE`: Secret — pehle se set hai; isi se website unlock hogi.
- `GROQ_API_KEY`: Secret — apni Groq key add karo. Iske bina AI feature kaam nahi karega.
- `GROQ_MODEL`: Plain text `openai/gpt-oss-20b` — pehle se configured hai.

Groq key ko GitHub, frontend code ya chat mein mat daalna.

## 4. App unlock

Pages URL kholo. Login screen par passcode enter karo. Successful login ke baad browser mein Secure, HttpOnly, SameSite=Strict 30-day session cookie set hoti hai.

**Tumhara current NovaCalc app passcode:**

`NC-bGckBisHW<do-not-paste-full-secret-in-repo>`

Passcode ko sirf apne private device par enter karo. Ise GitHub repository mein commit nahi karna.

## 5. GitHub repository privacy

Repository abhi Public hai. Private karne ke liye:

1. https://github.com/shubhm-01/Novacalc kholo.
2. Settings → General par jao.
3. Page ke bilkul neeche Danger Zone kholo.
4. Change repository visibility → Private select karke confirm karo.

Public repo mein source files sabko dikhte hain. Pages URL login screen se protected hai, lekin source code hide karne ke liye GitHub repo ko Private banana zaroori hai.

## 6. AI enable karna

Groq account banao: https://console.groq.com/keys. API key generate karke Cloudflare Pages ke Production environment mein `GROQ_API_KEY` naam ka Secret add karo. Key ko chat mein share mat karna. Variable save karne ke baad naya deployment trigger/redeploy karo.
