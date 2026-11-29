import worker, { type Env } from "../../worker/index";

type PagesContext = {
  request: Request;
  env: Omit<Env, "ASSETS">;
};

export const onRequest = ({ request, env }: PagesContext): Promise<Response> =>
  worker.fetch(request, env as Env);
