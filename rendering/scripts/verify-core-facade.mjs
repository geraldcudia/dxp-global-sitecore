#!/usr/bin/env node

import { existsSync, readFileSync } from "node:fs";

const REQUIRED_FILES = [
  "src/mh-web-core/index.ts",
  "src/mh-web-core/server.ts",
  "src/mh-web-core/globals.css",
  "next.config.ts",
  "tsconfig.json",
];

const REQUIRED_INDEX_EXPORTS = [
  'export * from "./sdk-next/src/client";',
  'export * from "./ui-kit/src";',
  'export * from "./utility/src";',
];

const REQUIRED_SERVER_EXPORTS = ['export * from "./sdk-next/src";'];

const REQUIRED_NEXT_ALIAS_SNIPPETS = [
  "'@mhadm/core/globals.css': path.join(mhWebCorePath, 'globals.css')",
  "'@mhadm/core/server': path.join(mhWebCorePath, 'server.ts')",
  "'@mhadm/core': path.join(mhWebCorePath, 'index.ts')",
];

const REQUIRED_TSCONFIG_PATH_SNIPPETS = [
  '"@mhadm/core"',
  '"src/mh-web-core/index.ts"',
  '"@mhadm/core/server"',
  '"src/mh-web-core/server.ts"',
  '"@mhadm/core/globals.css"',
  '"src/mh-web-core/globals.css"',
];

const failures = [];

function expectFile(path) {
  if (!existsSync(path)) {
    failures.push(`Missing required file: ${path}`);
  }
}

function expectIncludes(file, content, snippets, label) {
  for (const snippet of snippets) {
    if (!content.includes(snippet)) {
      failures.push(`${file} is missing ${label}: ${snippet}`);
    }
  }
}

function main() {
  for (const file of REQUIRED_FILES) {
    expectFile(file);
  }

  if (failures.length > 0) {
    reportAndExit();
  }

  const indexContent = readFileSync("src/mh-web-core/index.ts", "utf8");
  const serverContent = readFileSync("src/mh-web-core/server.ts", "utf8");
  const nextConfigContent = readFileSync("next.config.ts", "utf8").replaceAll('"', "'");
  const tsConfigContent = readFileSync("tsconfig.json", "utf8");

  expectIncludes(
    "src/mh-web-core/index.ts",
    indexContent,
    REQUIRED_INDEX_EXPORTS,
    "facade export"
  );
  expectIncludes(
    "src/mh-web-core/server.ts",
    serverContent,
    REQUIRED_SERVER_EXPORTS,
    "server facade export"
  );
  expectIncludes(
    "next.config.ts",
    nextConfigContent,
    REQUIRED_NEXT_ALIAS_SNIPPETS,
    "webpack alias entry"
  );
  expectIncludes(
    "tsconfig.json",
    tsConfigContent,
    REQUIRED_TSCONFIG_PATH_SNIPPETS,
    "compiler path mapping"
  );

  reportAndExit();
}

function reportAndExit() {
  if (failures.length > 0) {
    console.error("Core facade verification failed:");
    for (const failure of failures) {
      console.error(`- ${failure}`);
    }
    process.exit(1);
  }

  console.log(
    "Core facade verification passed (@mhadm/core alias + local facade contract intact)."
  );
}

main();
