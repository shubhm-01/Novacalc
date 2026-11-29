# Cloudflare Pages deployment

A Pages project has been created and linked to this GitHub repository.

- Project: `novacalc`
- Production hostname: `https://novacalc-3iu.pages.dev`
- Branch: `main`
- Root: `/`
- Build command: `bash .cloudflare-build.sh`
- Output directory: `ai-scientific-calculator/dist`

Set `GROQ_API_KEY` as a **Secret** in Cloudflare Pages → Settings → Environment variables (Production). The app passcode is already configured as a secret. Do not place either value in GitHub.

Build script restores the seven Base64 archive segments into `ai-scientific-calculator/`, stages the Pages Functions adapters at repository root, then builds the Vite app.
