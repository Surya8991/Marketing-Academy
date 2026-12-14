"use client";
import { useEffect, useRef } from "react";
import { SessionContext, SessionProvider, useSession, type SessionContextValue } from "next-auth/react";
import { pullAndMerge, startAutoSync } from "@/lib/sync-client";

const guestSession: SessionContextValue = {
  data: null,
  status: "unauthenticated",
  update: async () => null,
};

export default function SyncProvider({ enabled, children }: React.PropsWithChildren<{ enabled: boolean }>) {
  // Keep useSession consumers mounted without Auth.js fetches or cross-tab listeners.
  if (!enabled) return <SessionContext.Provider value={guestSession}>{children}</SessionContext.Provider>;
  return (
    <SessionProvider>
      <AccountSync>{children}</AccountSync>
    </SessionProvider>
  );
}

function AccountSync({ children }: React.PropsWithChildren) {
  const { data: session, status } = useSession();
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const pulledForUser = useRef<string | null>(null);

  useEffect(() => {
    if (status !== "authenticated" || !userId) {
      pulledForUser.current = null;
      return;
    }
    if (pulledForUser.current === userId) return;
    pulledForUser.current = userId;
    void pullAndMerge(userId);
  }, [status, userId]);

  useEffect(() => {
    if (status !== "authenticated" || !userId) return;
    return startAutoSync(userId);
  }, [status, userId]);

  return <>{children}</>;
}
