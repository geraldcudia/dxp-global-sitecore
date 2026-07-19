import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(process.cwd());
const distDir = process.env.NEXTJS_DIST_DIR || ".next";
const standaloneCandidates = [
  join(root, distDir, "standalone", "server.js"),
  join(root, distDir, "standalone", "rendering", "server.js"),
  join(root, ".next", "standalone", "server.js"),
  join(root, ".next", "standalone", "rendering", "server.js"),
  join(root, ".next-container", "standalone", "server.js"),
  join(root, ".next-container", "standalone", "rendering", "server.js"),
];

const standaloneServer = standaloneCandidates.find((candidate) =>
  existsSync(candidate),
);
const command = standaloneServer ? process.execPath : "next";
const args = standaloneServer ? [standaloneServer] : ["start"];

if (standaloneServer) {
  console.log(
    `[start-next] Starting Next standalone server: ${standaloneServer}`,
  );
} else {
  console.log(
    "[start-next] Standalone server not found. Falling back to next start.",
  );
}

const child = spawn(command, args, {
  cwd: root,
  env: process.env,
  shell: !standaloneServer && process.platform === "win32",
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error(`[start-next] Failed to start Next.js: ${error.message}`);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }

  process.exit(code ?? 0);
});
