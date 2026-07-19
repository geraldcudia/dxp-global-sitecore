"use client";

import * as React from "react";

export type UserContextProfile = {
  id?: string;
  name: string;
  points?: string;
  userImage?: string;
  role?: string;
};

type UserContextValue = UserContextProfile | null;

const UserContext = React.createContext<UserContextValue>(null);

type UserContextProviderProps = {
  profile?: UserContextValue;
  children: React.ReactNode;
};

export function UserContextProvider({
  profile = null,
  children,
}: UserContextProviderProps) {
  return (
    <UserContext.Provider value={profile}>{children}</UserContext.Provider>
  );
}

export function useUserContext() {
  return React.useContext(UserContext);
}
