import { authClient } from "./client/auth-client";

export type Session = typeof authClient.$Infer.Session;

export async function getSession(headers: Headers): Promise<Session | null> {
  const { data } = await authClient.getSession({
    fetchOptions: {
      headers: { cookie: headers.get("cookie") ?? "" },
    },
  });

  return data;
}
