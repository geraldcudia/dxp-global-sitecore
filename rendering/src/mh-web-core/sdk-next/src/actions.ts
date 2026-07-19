"use server";

import { signIn, signOut } from "./default-auth";

export async function mhSignIn(...args: Parameters<typeof signIn>) {
  return signIn(...args);
}

export async function mhSignOut(...args: Parameters<typeof signOut>) {
  return signOut(...args);
}
