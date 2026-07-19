"use client";

import * as React from "react";

import {
  ANONYMOUS_AUTH_CONTEXT,
  canStaffBookOnBehalf,
  canStaffViewOwnerData,
  isActivatedOwnerContext,
  type MhAuthContext,
} from "./auth-context";

const MhAuthContextStore = React.createContext<MhAuthContext>(
  ANONYMOUS_AUTH_CONTEXT,
);

export type MhAuthContextProviderProps = {
  value?: MhAuthContext | null;
  children: React.ReactNode;
};

export function MhAuthContextProvider({
  value,
  children,
}: MhAuthContextProviderProps) {
  return (
    <MhAuthContextStore.Provider value={value ?? ANONYMOUS_AUTH_CONTEXT}>
      {children}
    </MhAuthContextStore.Provider>
  );
}

export function useMhAuthContext(): MhAuthContext {
  return React.useContext(MhAuthContextStore);
}

export function useMhViewerAccess() {
  const authContext = useMhAuthContext();
  return React.useMemo(
    () => ({
      authContext,
      isAuthenticated: authContext.isAuthenticated,
      isOwner: authContext.actorType === "owner",
      isStaffImpersonating: authContext.actorType === "staff",
      isGuest: authContext.actorType === "guest",
      isPreActivatedOwner: authContext.ownerState === "PREACTIVATED",
      isActivatedOwner: isActivatedOwnerContext(authContext),
      canViewOwnerData:
        authContext.actorType === "owner" || canStaffViewOwnerData(authContext),
      canBookOnBehalf:
        (authContext.actorType === "owner" && authContext.isAuthenticated) ||
        canStaffBookOnBehalf(authContext),
    }),
    [authContext],
  );
}
