#!/usr/bin/env node

import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const UI_KIT_COMPONENTS_ROOT = "src/mh-web-core/ui-kit/src/components";
const FILE_EXTENSIONS = new Set([".ts", ".tsx"]);
const IGNORE_FILE_PATTERNS = [".stories.ts", ".stories.tsx", ".test.ts", ".test.tsx"];
const DISALLOWED_PATTERNS = [
  {
    label: "direct-generated-api-import",
    regex: /from\s+["'][^"']*api\/generated[^"']*["']/,
    message:
      "ui-kit components must not import generated API modules directly. Use sdk-api adapters instead.",
  },
  {
    label: "direct-auth-endpoint-awareness",
    regex: /["'`]\/api\/auth\//,
    message:
      "ui-kit components must not hardcode /api/auth endpoints. Use sdk-api auth-browser adapter instead.",
  },
];

function walkFiles(rootDir) {
  const queue = [rootDir];
  const files = [];

  while (queue.length > 0) {
    const current = queue.shift();
    if (!current) continue;

    for (const entry of readdirSync(current)) {
      const absolutePath = join(current, entry);
      const stat = statSync(absolutePath);
      if (stat.isDirectory()) {
        queue.push(absolutePath);
        continue;
      }

      const extension = extname(absolutePath);
      if (!FILE_EXTENSIONS.has(extension)) continue;
      if (IGNORE_FILE_PATTERNS.some((pattern) => absolutePath.endsWith(pattern))) {
        continue;
      }

      files.push(absolutePath.replaceAll("\\", "/"));
    }
  }

  return files.sort();
}

const violations = [];
for (const filePath of walkFiles(UI_KIT_COMPONENTS_ROOT)) {
  const content = readFileSync(filePath, "utf8");

  for (const rule of DISALLOWED_PATTERNS) {
    if (rule.regex.test(content)) {
      violations.push({ filePath, rule });
    }
  }
}

if (violations.length > 0) {
  console.error("ui-kit boundary verification failed:");
  for (const violation of violations) {
    console.error(`- ${violation.filePath}: ${violation.rule.label}`);
    console.error(`  ${violation.rule.message}`);
  }
  process.exit(1);
}

console.log(
  "ui-kit boundary verification passed (no direct generated/api-auth endpoint awareness in runtime components)."
);
