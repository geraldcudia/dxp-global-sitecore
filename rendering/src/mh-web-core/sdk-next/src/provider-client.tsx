"use client";

import {
  type UserContextProfile,
  UserContextProvider,
} from "@mhadm/ui-kit";
import type React from "react";

import { type MhOwnerTier, resolveMhOwnerTierLabel } from "./auth-context";

type MhUserContextProfileProviderProps = {
  children: React.ReactNode;
  ownerTier?: MhOwnerTier;
  profile: UserContextProfile | null;
};

export function MhUserContextProfileProvider({
  children,
  ownerTier,
  profile,
}: MhUserContextProfileProviderProps): React.JSX.Element {
  const ownerTierLabel = resolveMhOwnerTierLabel(ownerTier);
  const resolvedProfile =
    profile && ownerTierLabel && !profile.role
      ? {
          ...profile,
          role: ownerTierLabel,
        }
      : profile;

  return (
    <UserContextProvider profile={resolvedProfile}>
      {children}
    </UserContextProvider>
  );
}
