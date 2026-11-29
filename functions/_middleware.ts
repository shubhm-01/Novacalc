interface AppEnv {
  APP_PASSCODE?: string;
}

interface PagesContext {
  request: Request;
  env: AppEnv;
  next: () => Promise<Response>;
}

const COOKIE_NAME = "nc_session";
const SESSION_MAX_AGE = 60 * 60 * 24 * 30;

const LOGIN_PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#090d16">
<title>NovaCalc · Private login</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 0%,#182b42 0%,#090d16 62%);color:#f2f6ff;font:16px system-ui,-apple-system,Segoe UI,sans-serif}
main{width:min(100%,390px);padding:30px;border:1px solid #26354a;border-radius:24px;background:rgba(15,23,37,.94);box-shadow:0 24px 80px #0008}
.mark{display:grid;place-items:center;width:56px;height:56px;border-radius:17px;background:#183c3a;color:#69e6c1;font-size:28px}
h1{margin:18px 0 6px;font-size:26px;letter-spacing:-.5px}p{color:#9eacc0;line-height:1.5;margin:8px 0 20px}
label{display:block;margin:0 0 8px;color:#c7d2e3;font-size:13px}
input{width:100%;padding:14px 15px;border:1px solid #33445b;border-radius:12px;background:#0b1220;color:white;font:inherit;outline:none}
input:focus{border-color:#56c9ad;box-shadow:0 0 0 3px #56c9ad24}
button{width:100%;margin-top:14px;padding:14px;border:0;border-radius:12px;background:#58d5b4;color:#07130f;font:700 15px system-ui;cursor:pointer}
.error{margin:12px 0 0;color:#ff9b9b;font-size:13px}
small{display:block;margin-top:20px;color:#718198;text-align:center;font-size:12px}
</style>
</head>
<body><main><div class="mark">∑</div><h1>NovaCalc</h1><p>This is your personal scientific calculator. Enter your private passcode to continue.</p>
ERROR_PLACEHOLDER
<form method="post" action="/login">
<label for="passcode">App passcode</label>
<input id="passcode" name="passcode" type="password" autocomplete="current-password" required autofocus>
<button type="submit">Unlock calculator</button>
</form><small>Private access · Session lasts 30 days on this device</small></main></body></html>`;

function loginPage(showError = false): Response {
  const errorHtml = showError ? '<p class="error">Password incorrect. Please try again.</p>' : "";
  const html = LOGIN_PAGE.replace("ERROR_PLACEHOLDER", errorHtml);
  return new Response(html, {
    status: showError ? 401 : 200,
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-store"
    }
  });
}

async function sessionToken(secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );
  const signature = new Uint8Array(await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode("novacalc-private-session-v1")
  ));
  let binary = "";
  for (const byte of signature) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function readCookie(request: Request, name: string): string {
  const header = request.headers.get("cookie") || "";
  const pair = header.split(";").map((part) => part.trim()).find((part) => part.startsWith(name + "="));
  return pair ? decodeURIComponent(pair.slice(name.length + 1)) : "";
}

export const onRequest = async ({ request, env, next }: PagesContext): Promise<Response> => {
  const url = new URL(request.url);

  const isPublicPwaAsset = url.pathname === '/manifest.webmanifest'
    || url.pathname === '/sw.js'
    || url.pathname === '/offline.html'
    || url.pathname.startsWith('/icons/');
  if (isPublicPwaAsset) return next();

  if (!env.APP_PASSCODE) {
    return new Response("NovaCalc is locked until APP_PASSCODE is configured in Cloudflare Pages secrets.", {
      status: 503,
      headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" }
    });
  }

  if (url.pathname === "/login") {
    if (request.method === "GET") return loginPage();

    if (request.method === "POST") {
      const form = await request.formData();
      const supplied = String(form.get("passcode") || "");
      if (supplied !== env.APP_PASSCODE) return loginPage(true);

      const token = await sessionToken(env.APP_PASSCODE);
      return new Response(null, {
        status: 303,
        headers: {
          location: "/",
          "set-cookie": COOKIE_NAME + "=" + token + "; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=" + SESSION_MAX_AGE,
          "cache-control": "no-store"
        }
      });
    }

    return new Response("Method not allowed", { status: 405 });
  }

  if (url.pathname === "/logout") {
    return new Response(null, {
      status: 303,
      headers: {
        location: "/login",
        "set-cookie": COOKIE_NAME + "=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0",
        "cache-control": "no-store"
      }
    });
  }

  const expected = await sessionToken(env.APP_PASSCODE);
  const actual = readCookie(request, COOKIE_NAME);
  if (actual !== expected) {
    return new Response(null, {
      status: 302,
      headers: { location: "/login", "cache-control": "no-store" }
    });
  }

  return next();
};
