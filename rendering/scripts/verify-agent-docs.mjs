import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const renderingRoot = process.cwd();
const repoRoot = path.resolve(renderingRoot, "..");

const errors = [];

const requiredFiles = [
  "AGENTS.md",
  "CLAUDE.md",
  ".cursor/rules/project-context.mdc",
  "copilot-instructions.md",
  "docs/ai/README.md",
  "docs/ai/agent-harness.md",
  "docs/ai/agent-architecture-known-debt.md",
  "docs/ai/browser-runtime-verification.md",
  "docs/ai/tech-debt-garbage-collection.md",
  "rendering/AGENTS.md",
  "rendering/docs/specs/index.md",
  "rendering/docs/specs/testing.md",
];

const maxLines = new Map([
  ["AGENTS.md", 160],
  [".cursor/rules/project-context.mdc", 200],
  ["copilot-instructions.md", 400],
]);

function readRepoFile(relativePath) {
  return readFileSync(path.join(repoRoot, relativePath), "utf8");
}

function assertFileExists(relativePath) {
  const absolutePath = path.join(repoRoot, relativePath);
  if (!existsSync(absolutePath)) {
    errors.push(`Missing required file: ${relativePath}`);
  }
}

function listFiles(directory, predicate) {
  const result = [];
  const absoluteDirectory = path.join(repoRoot, directory);

  for (const entry of readdirSync(absoluteDirectory)) {
    const absolutePath = path.join(absoluteDirectory, entry);
    const relativePath = path.relative(repoRoot, absolutePath).replaceAll(path.sep, "/");
    const stat = statSync(absolutePath);

    if (stat.isDirectory()) {
      result.push(...listFiles(relativePath, predicate));
      continue;
    }

    if (predicate(relativePath)) {
      result.push(relativePath);
    }
  }

  return result;
}

function normalizeMarkdownTarget(rawTarget) {
  const trimmed = rawTarget.trim();
  if (trimmed.startsWith("<") && trimmed.includes(">")) {
    return trimmed.slice(1, trimmed.indexOf(">"));
  }

  return trimmed.split(/\s+/)[0];
}

function checkMarkdownLinks(relativePath) {
  if (!existsSync(path.join(repoRoot, relativePath))) {
    return;
  }
  const content = readRepoFile(relativePath);
  const linkPattern = /!?\[[^\]]*]\(([^)]+)\)/g;
  let match;

  while ((match = linkPattern.exec(content)) !== null) {
    const target = normalizeMarkdownTarget(match[1]);

    if (
      !target ||
      target.startsWith("#") ||
      target.startsWith("http://") ||
      target.startsWith("https://") ||
      target.startsWith("mailto:") ||
      target.startsWith("app://")
    ) {
      continue;
    }

    const [targetPath] = target.split("#");
    const resolvedPath = path.resolve(path.dirname(path.join(repoRoot, relativePath)), targetPath);

    if (!existsSync(resolvedPath)) {
      errors.push(`${relativePath} links to missing path: ${target}`);
    }
  }
}

for (const file of requiredFiles) {
  assertFileExists(file);
}

for (const [file, limit] of maxLines.entries()) {
  if (!existsSync(path.join(repoRoot, file))) {
    continue;
  }

  const lineCount = readRepoFile(file).trimEnd().split("\n").length;
  if (lineCount > limit) {
    errors.push(`${file} is ${lineCount} lines; keep this adapter at or below ${limit} lines`);
  }
}

const docsAiFiles = listFiles("docs/ai", (file) => file.endsWith(".md"));
const renderingSpecFiles = listFiles("rendering/docs/specs", (file) => file.endsWith(".md"));
const instructionFiles = [
  "AGENTS.md",
  "CLAUDE.md",
  ".cursor/rules/project-context.mdc",
  "copilot-instructions.md",
  "rendering/AGENTS.md",
];

for (const file of [...docsAiFiles, ...renderingSpecFiles, ...instructionFiles]) {
  checkMarkdownLinks(file);
}

const aiReadme = readRepoFile("docs/ai/README.md");
for (const file of docsAiFiles) {
  if (file === "docs/ai/README.md") {
    continue;
  }

  const basename = path.basename(file);
  if (!aiReadme.includes(basename)) {
    errors.push(`docs/ai/README.md does not list ${basename}`);
  }
}

const specsIndex = readRepoFile("rendering/docs/specs/index.md");
for (const file of renderingSpecFiles) {
  if (file === "rendering/docs/specs/index.md") {
    continue;
  }

  const basename = path.basename(file);
  if (!specsIndex.includes(basename)) {
    errors.push(`rendering/docs/specs/index.md does not list ${basename}`);
  }
}

const packageJson = JSON.parse(readRepoFile("rendering/package.json"));
const expectedScripts = [
  "agent:verify",
  "agent:verify:docs",
  "agent:verify:architecture",
  "agent:verify:ui",
  "agent:verify:api",
  "agent:verify:auth",
];

for (const scriptName of expectedScripts) {
  if (!packageJson.scripts?.[scriptName]) {
    errors.push(`rendering/package.json is missing script: ${scriptName}`);
  }
}

if (errors.length > 0) {
  console.error("Agent docs verification failed:");
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log("Agent docs verification passed.");
