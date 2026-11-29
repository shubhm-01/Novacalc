# Cloudflare Pages deployment

A Pages project is already created and linked to this GitHub repository.

- Project: `novacalc`
- Production hostname: https://novacalc-3iu.pages.dev
- Branch: `main`
- Root: `/`
- Build command: `bash .cloudflare-build.sh`
- Output directory: `ai-scientific-calculator/dist`

## Runtime secrets

In Cloudflare Pages → Settings → Environment variables → Production:

- `APP_PASSCODE`: Secret, already configured. It protects the deployed site with the Pages middleware and protects the AI endpoint.
- `GROQ_API_KEY`: Secret, still needs your own Groq key before AI interpretation can work.
- `GROQ_MODEL`: Plain text `openai/gpt-oss-20b`, already configured.

Never put secrets in this repository or any Vite `VITE_*` variable.

## Private access

The root `functions/_middleware.ts` serves a passcode login and protects every route using a Secure, HttpOnly, SameSite=Strict cookie. The GitHub repository itself remains Public until you change its visibility manually to Private in Settings → General → Danger Zone.

## Build details

The build script restores the source archive into `ai-scientific-calculator/`, copies its shared Worker module to the repository root, then installs dependencies and builds the Vite frontend. Root `functions/` contains the site middleware and API route adapters, so the build script preserves it.

## Latest successful deployment

The Pages deployment pipeline reported successful build and deployment. The live URL is the hostname above.
