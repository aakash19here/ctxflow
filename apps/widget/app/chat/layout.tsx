import { getSession } from "@repo/auth/session";
import { cn } from "@repo/ui/lib/utils";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";

const getCachedSession = cache(async () => {
  return await getSession(await headers());
});

async function AuthGuard({ children }: { children: React.ReactNode }) {
  const session = await getCachedSession();

  if (!session || !session.user) {
    redirect("/login");
  }

  return (
    <div
      className={cn(
        "flex h-screen w-full flex-col bg-white overflow-hidden relative"
      )}
    >
      {children}
    </div>
  );
}

export default function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AuthGuard>{children}</AuthGuard>;
}
