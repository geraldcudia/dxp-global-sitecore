#!/usr/bin/env node

import { existsSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const COMPAT_API_ROOT = "src/mh-web-core/ui-kit/src/api";
const ALLOWED_COMPAT_API_FILES = new Set([
  "index.ts",
  "fetch-mutator.ts",
]);

const REQUIRED_PRESENT = [
  "src/mh-web-core/index.ts",
  "src/mh-web-core/server.ts",
  "src/mh-web-core/globals.css",
  "src/mh-web-core/sdk-api/src/specs/content-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/member-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/payment-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/specs/reservation-service-openapi.yaml",
  "src/mh-web-core/sdk-api/src/generated",
];

const failures = [];

function collectFiles(rootDir) {
  const queue = [rootDir];
  const files = [];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;

    const entries = readdirSync(current);
    for (const entry of entries) {
      const absolutePath = join(current, entry);
      const stat = statSync(absolutePath);
      if (stat.isDirectory()) {
        queue.push(absolutePath);
        continue;
      }

      const relativePath = absolutePath
        .slice(rootDir.length + 1)
        .replaceAll("\\", "/");
      files.push(relativePath);
    }
  }

  return files.sort();
}

if (existsSync(COMPAT_API_ROOT)) {
  const actualCompatFiles = collectFiles(COMPAT_API_ROOT);
  for (const file of actualCompatFiles) {
    if (!ALLOWED_COMPAT_API_FILES.has(file)) {
      failures.push(
        `Unexpected ui-kit API artifact found: ${COMPAT_API_ROOT}/${file}`
      );
    }
  }
}

for (const target of REQUIRED_PRESENT) {
  if (!existsSync(target)) {
    failures.push(`Missing required cutover artifact: ${target}`);
  }
}

if (failures.length > 0) {
  console.error("Cutover policy verification failed:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(
  "Cutover policy verification passed (DDSEA sdk-api is source-of-truth; ui-kit API path is compatibility-wrapper only)."
);
