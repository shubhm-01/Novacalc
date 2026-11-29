# NovaCalc — Personal AI Scientific Calculator

Mobile-first, dark-mode scientific calculator with natural-language AI input, voice entry, step-by-step solutions, calculation history and advanced symbolic maths.

## Restore the source code

The source archive is split into Base64 text files to fit GitHub's file upload limits. Clone this repository, then run one command:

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

Open http://localhost:5173. Local development uses the Worker API passcode check; the site-wide login page is enabled on the deployed Pages site.

Groq API key: https://console.groq.com/keys

## Live Cloudflare Pages deployment

The Pages project is already created and linked to this repository:

- Project: `novacalc`
- URL: https://novacalc-3iu.pages.dev
- Git repository: `shubhm-01/Novacalc`
- Production branch: `main`
- Root: `/`
- Build command: `bash .cloudflare-build.sh`
- Build output directory: `ai-scientific-calculator/dist`

The build script restores the source archive, copies the shared Worker module and builds the Vite app. The repository's root `functions/` directory contains a Pages middleware login gate and the API adapters.

## Cloudflare environment variables

In Cloudflare Pages → NovaCalc → Settings → Environment variables, add/check these in **Production**:

- `APP_PASSCODE`: Secret — already configured. It unlocks the whole deployed website and the AI API.
- `GROQ_API_KEY`: Secret — add your own key from https://console.groq.com/keys. AI remains unavailable until this is set.
- `GROQ_MODEL`: Plain text — `openai/gpt-oss-20b` (already configured).

Never put API keys in GitHub source files, Vite `VITE_*` variables or chat messages.

## Personal-use privacy

The deployed Pages site is protected by a passcode login. After successful login, the middleware sets a 30-day Secure, HttpOnly, SameSite=Strict cookie. The same middleware protects the static app and API routes.

**The GitHub repository is currently Public.** Change it to Private in GitHub → Settings → General → Danger Zone → Change repository visibility → Private to hide the source files. The Pages hostname remains internet-reachable but shows the login gate.

## Included features

- Scientific calculations: natural/common logarithms, trigonometry, powers, roots and more (Math.js).
- Advanced symbolic maths: equation solving, differentiation and integration (Nerdamer).
- Groq AI question interpretation in Hindi, English and Hinglish.
- Voice input, step-by-step results and local calculation history.
- Installable PWA with a mobile-first dark interface.
