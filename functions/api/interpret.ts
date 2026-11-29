import worker, { type Env } from "../../worker/index";

type PagesContext = {
  request: Request;
  env: Omit<Env, "ASSETS">;
};

// The middleware validates the HttpOnly session cookie before this route runs.
// Pass the server-side secret to the shared Worker handler without exposing it
// to browser JavaScript.
export const onRequest = ({ request, env }: PagesContext): Promise<Response> => {
  const headers = new Headers(request.headers);
  if (env.APP_PASSCODE) headers.set("x-app-passcode", env.APP_PASSCODE);
  return worker.fetch(new Request(request, { headers }), env as Env);
};
