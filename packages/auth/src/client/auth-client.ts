import {
  magicLinkClient,
  emailOTPClient,
  adminClient,
} from "better-auth/client/plugins";

import { createAuthClient } from "better-auth/react";
import { env } from "@repo/env/web";

export const authClient = createAuthClient({
  plugins: [magicLinkClient(), emailOTPClient(), adminClient()],
  baseURL: env.NEXT_PUBLIC_SERVER_URL,
  fetchOptions: {
    credentials: "include",
  },
});
