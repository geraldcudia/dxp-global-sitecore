import { cpSync, existsSync, rmSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const distDir = process.env.NEXTJS_DIST_DIR || ".next";
const standaloneDir = join(root, distDir, "standalone");
const staticSource = join(root, distDir, "static");
const staticTarget = join(standaloneDir, distDir, "static");
const publicSource = join(root, "public");
const publicTarget = join(standaloneDir, "public");

if (!existsSync(standaloneDir)) {
  console.log(
    `[prepare-standalone] No standalone output found at ${standaloneDir}; skipping standalone asset preparation.`,
  );
  process.exit(0);
}

if (existsSync(staticSource)) {
  rmSync(staticTarget, { recursive: true, force: true });
  cpSync(staticSource, staticTarget, { recursive: true });
}

if (existsSync(publicSource)) {
  rmSync(publicTarget, { recursive: true, force: true });
  cpSync(publicSource, publicTarget, { recursive: true });
}

console.log("[prepare-standalone] Standalone assets are ready.");
