import type { NextAuthResult } from "next-auth";

import { handlers } from "./default-auth";

export const GET: NextAuthResult["handlers"]["GET"] = handlers.GET;
export const POST: NextAuthResult["handlers"]["POST"] = handlers.POST;
