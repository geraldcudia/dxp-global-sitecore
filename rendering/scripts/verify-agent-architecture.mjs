import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const renderingRoot = process.cwd();
const repoRoot = path.resolve(renderingRoot, "..");
const knownDebtPath = path.join(repoRoot, "docs/ai/agent-architecture-known-debt.md");
const errors = [];

function readFile(absolutePath) {
  return readFileSync(absolutePath, "utf8");
}

function toRenderingRelative(absolutePath) {
  return path.relative(renderingRoot, absolutePath).replaceAll(path.sep, "/");
}

function listSourceFiles(directory) {
  const absoluteDirectory = path.join(renderingRoot, directory);
  if (!existsSync(absoluteDirectory)) {
    return [];
  }

  const files = [];
  for (const entry of readdirSync(absoluteDirectory)) {
    const absolutePath = path.join(absoluteDirectory, entry);
    const stat = statSync(absolutePath);

    if (stat.isDirectory()) {
      files.push(...listSourceFiles(path.relative(renderingRoot, absolutePath)));
      continue;
    }

    if (/\.(ts|tsx)$/.test(entry)) {
      files.push(absolutePath);
    }
  }

  return files;
}

function readKnownDebt() {
  if (!existsSync(knownDebtPath)) {
    errors.push("Missing docs/ai/agent-architecture-known-debt.md");
    return new Set();
  }

  const content = readFile(knownDebtPath);
  const entries = new Set();
  const pathPattern = /`([^`]+\.(?:ts|tsx))`/g;
  let match;

  while ((match = pathPattern.exec(content)) !== null) {
    entries.add(match[1].replace(/^rendering\//, ""));
  }

  return entries;
}

function findImportSpecifiers(content) {
  const specifiers = [];
  const importPattern = /\b(?:import|export)\b[\s\S]*?\bfrom\s*["']([^"']+)["']/g;
  const dynamicImportPattern = /\bimport\s*\(\s*["']([^"']+)["']\s*\)/g;
  let match;

  while ((match = importPattern.exec(content)) !== null) {
    specifiers.push(match[1]);
  }

  while ((match = dynamicImportPattern.exec(content)) !== null) {
    specifiers.push(match[1]);
  }

  return specifiers;
}

function isGeneratedApiImport(specifier) {
  return (
    specifier.includes("sdk-api/src/generated") ||
    specifier.includes("/api/generated/") ||
    specifier.endsWith("/api/generated")
  );
}

function isForbiddenContentSdkImport(specifier) {
  return (
    specifier.includes("@sitecore-content-sdk/nextjs/config-cli") ||
    specifier.includes("@sitecore-content-sdk/nextjs/tools")
  );
}

const knownDebt = readKnownDebt();

for (const debtPath of knownDebt) {
  if (!existsSync(path.join(renderingRoot, debtPath))) {
    errors.push(`Known architecture debt path no longer exists; remove it from docs/ai/agent-architecture-known-debt.md: ${debtPath}`);
  }
}

const guardedFiles = [
  ...listSourceFiles("src/components"),
  ...listSourceFiles("src/mh-web-core/ui-kit/src"),
  ...listSourceFiles("src/app"),
];

for (const absolutePath of guardedFiles) {
  const relativePath = toRenderingRelative(absolutePath);
  const content = readFile(absolutePath);
  const specifiers = findImportSpecifiers(content);

  for (const specifier of specifiers) {
    if (isForbiddenContentSdkImport(specifier)) {
      errors.push(`${relativePath} imports server/build-only Sitecore SDK module: ${specifier}`);
    }

    if (isGeneratedApiImport(specifier) && !knownDebt.has(relativePath)) {
      errors.push(`${relativePath} imports generated API directly: ${specifier}`);
    }
  }
}

if (errors.length > 0) {
  console.error("Agent architecture verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Agent architecture verification passed.");
