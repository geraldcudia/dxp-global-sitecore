import {
  type UserContextProfile,
} from "@mhadm/ui-kit";
import type { Session } from "next-auth";
import * as React from "react";

import { MhAuthContextProvider } from "./auth-context.client";
import { auth } from "./default-auth";
import {
  resolveMhAuthContextFromSession,
  resolveMhOwnerTierLabel,
} from "./auth-context";
import { MhUserContextProfileProvider } from "./provider-client";

type MhSession = Session | null;

export type MhUserProviderProps = {
  children: React.ReactNode;
  mapProfile?: (session: MhSession) => UserContextProfile | null;
  initialData?: unknown; // Kept for backwards compatibility but unused
};

export function mapSessionToUserContextProfile(
  session: MhSession,
): UserContextProfile | null {
  if (!session?.user) {
    return null;
  }

  const authContext = resolveMhAuthContextFromSession(session);
  const fallbackName = session.user.email ?? "Member";
  const ownerTierLabel = resolveMhOwnerTierLabel(authContext.ownerTier);

  return {
    id: session.user.id,
    name: session.user.name ?? fallbackName,
    userImage: session.user.image ?? undefined,
    ...(ownerTierLabel ? { role: ownerTierLabel } : {}),
  };
}

export async function MhUserProvider({
  children,
  mapProfile = mapSessionToUserContextProfile,
}: MhUserProviderProps) {
  const session = (await auth()) as MhSession;
  const authContext = resolveMhAuthContextFromSession(session);
  const hasUserId = Boolean(session?.user?.id);
  const profile = hasUserId ? mapProfile(session) : null;

  return (
    <MhAuthContextProvider value={authContext}>
      <MhUserContextProfileProvider
        ownerTier={authContext.ownerTier}
        profile={profile}
      >
        {children}
      </MhUserContextProfileProvider>
    </MhAuthContextProvider>
  );
}
