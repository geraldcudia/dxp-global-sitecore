#!/usr/bin/env node

import { spawnSync } from "node:child_process";

const TARGETS = [
  "src/mh-web-core/sdk-api/src/specs/content-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/member-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/payment-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/reservation-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/generated",
];

function run(cmd, args, options = {}) {
  const result = spawnSync(cmd, args, {
    stdio: "pipe",
    encoding: "utf8",
    ...options,
  });

  if (result.error) {
    throw result.error;
  }

  return result;
}

function getDirtySet() {
  const status = run("git", ["status", "--porcelain", "--", ...TARGETS]);
  if (status.status !== 0) {
    throw new Error(
      `Unable to read git status.\n${status.stderr || status.stdout || ""}`
    );
  }

  return new Set(
    status.stdout
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => line.slice(3))
  );
}

function diffSet(before, after) {
  const introduced = [];
  for (const file of after) {
    if (!before.has(file)) introduced.push(file);
  }
  return introduced.sort();
}

function main() {
  const before = getDirtySet();

  const sync = run("npm", ["run", "sync-api"], { stdio: "inherit" });
  if (sync.status !== 0) {
    process.exit(sync.status ?? 1);
  }

  const after = getDirtySet();
  const introduced = diffSet(before, after);

  if (introduced.length > 0) {
    console.error("\nGenerated API artifacts are stale or inconsistent.");
    console.error("Do not copy generated files manually from another repo.");
    console.error("Re-run `npm run sync-api` and commit regenerated outputs:");
    for (const file of introduced) console.error(`- ${file}`);
    process.exit(1);
  }

  console.log(
    "API generation verify passed. No new generated diff was introduced by sync-api."
  );
}

main();
