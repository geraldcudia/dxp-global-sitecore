import NextAuth from "next-auth";

import { createMhAuthConfig, type CreateMhAuthOptions } from "./config";

export function createMhAuth(options: CreateMhAuthOptions = {}) {
  return NextAuth(createMhAuthConfig(options));
}
