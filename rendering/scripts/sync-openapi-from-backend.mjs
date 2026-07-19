#!/usr/bin/env node

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const TARGET_CONFIGS = {
  user: {
    outputPath: resolve(ROOT, "src/mh-web-core/sdk-api/src/specs/openapi.json"),
    defaultFilePath: resolve(ROOT, "../mh-auth/openapi.json"),
    defaultUrl:
      "https://mh-api-dev.nprd.anantaravacationclub.com/user/documentation/json",
    envPathKeys: ["OPENAPI_USER_SOURCE_PATH", "OPENAPI_SOURCE_PATH"],
    envUrlKeys: ["OPENAPI_USER_SOURCE_URL", "OPENAPI_SOURCE_URL"],
  },
  dab: {
    outputPath: resolve(
      ROOT,
      "src/mh-web-core/sdk-api/src/specs/dab.openapi.json"
    ),
    defaultFilePath: null,
    defaultUrl:
      "https://mh-api-dev.nprd.anantaravacationclub.com/dab/documentation/json",
    envPathKeys: ["OPENAPI_DAB_SOURCE_PATH"],
    envUrlKeys: ["OPENAPI_DAB_SOURCE_URL"],
  },
};
const TARGET_NAMES = Object.keys(TARGET_CONFIGS);

function isObject(value) {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function normalizeNullabilityForOpenApi3(document) {
  const stats = {
    nullTypeConverted: 0,
    nullUnionConverted: 0,
  };

  function normalize(node) {
    if (Array.isArray(node)) {
      return node.map((item) => normalize(item));
    }

    if (!isObject(node)) {
      return node;
    }

    for (const [key, value] of Object.entries(node)) {
      node[key] = normalize(value);
    }

    normalizeSchemaUnion(node, "anyOf");
    normalizeSchemaUnion(node, "oneOf");
    normalizeSchemaType(node);

    return node;
  }

  function normalizeSchemaUnion(schemaNode, key) {
    const schemas = schemaNode[key];
    if (!Array.isArray(schemas) || schemas.length === 0) {
      return;
    }

    const nonNullSchemas = schemas.filter(
      (item) => !(isObject(item) && item.type === "null")
    );

    if (nonNullSchemas.length === schemas.length) {
      return;
    }

    stats.nullUnionConverted += 1;
    schemaNode.nullable = true;

    if (nonNullSchemas.length === 1) {
      const candidate = nonNullSchemas[0];
      delete schemaNode[key];

      if (isObject(candidate) && "$ref" in candidate) {
        schemaNode.allOf = [candidate];
        return;
      }

      if (isObject(candidate)) {
        for (const [candidateKey, candidateValue] of Object.entries(candidate)) {
          schemaNode[candidateKey] = candidateValue;
        }
      }
      return;
    }

    schemaNode[key] = nonNullSchemas;
  }

  function normalizeSchemaType(schemaNode) {
    if (schemaNode.type === "null") {
      delete schemaNode.type;
      schemaNode.nullable = true;
      stats.nullTypeConverted += 1;
      return;
    }

    if (Array.isArray(schemaNode.type) && schemaNode.type.includes("null")) {
      const nonNullTypes = schemaNode.type.filter((value) => value !== "null");
      schemaNode.nullable = true;
      stats.nullTypeConverted += 1;

      if (nonNullTypes.length === 0) {
        delete schemaNode.type;
      } else if (nonNullTypes.length === 1) {
        schemaNode.type = nonNullTypes[0];
      } else {
        schemaNode.type = nonNullTypes;
      }
    }
  }

  const normalized = normalize(document);
  return { normalized, stats };
}

function readSpecFromFile(absolutePath) {
  const raw = readFileSync(absolutePath, "utf8");
  const json = JSON.parse(raw);
  if (!json.openapi && !json.swagger) {
    console.error(
      "File does not look like OpenAPI (missing openapi/swagger field):",
      absolutePath
    );
    process.exit(1);
  }
  return json;
}

async function fetchSpecFromUrl(url) {
  console.log("Fetching OpenAPI spec from:", url);
  const res = await fetch(url, {
    headers: { accept: "application/json" },
  });
  if (!res.ok) {
    console.error(
      "Failed to fetch:",
      res.status,
      res.statusText,
      await res.text().catch(() => "")
    );
    process.exit(1);
  }
  const json = await res.json();
  if (!json.openapi && !json.swagger) {
    console.error(
      "Response does not look like OpenAPI (missing openapi/swagger field)."
    );
    process.exit(1);
  }
  return json;
}

function readFirstDefinedEnv(keys) {
  for (const key of keys) {
    const value = process.env[key];
    if (value && value.trim().length > 0) {
      return value.trim();
    }
  }
  return null;
}

function parseTargetsArg() {
  const args = process.argv.slice(2);
  let target = "all";

  for (let i = 0; i < args.length; i += 1) {
    const arg = args[i];
    if (arg === "--target" && args[i + 1]) {
      target = args[i + 1];
      i += 1;
      continue;
    }
    if (arg.startsWith("--target=")) {
      target = arg.slice("--target=".length);
      continue;
    }
    if (arg === "user" || arg === "dab" || arg === "all") {
      target = arg;
    }
  }

  if (target === "all") {
    return TARGET_NAMES;
  }
  if (!TARGET_NAMES.includes(target)) {
    console.error(
      `Unknown target "${target}". Use one of: ${[...TARGET_NAMES, "all"].join(", ")}`
    );
    process.exit(1);
  }
  return [target];
}

function resolveInputFilePath(config) {
  const explicitPath = readFirstDefinedEnv(config.envPathKeys);
  if (explicitPath) {
    return {
      absolutePath: resolve(ROOT, explicitPath),
      isExplicit: true,
    };
  }
  if (!config.defaultFilePath) {
    return null;
  }
  return {
    absolutePath: config.defaultFilePath,
    isExplicit: false,
  };
}

async function syncSingleTarget(targetName) {
  const config = TARGET_CONFIGS[targetName];
  const inputFile = resolveInputFilePath(config);
  let json = null;

  console.log(`\n=== Syncing OpenAPI target: ${targetName} ===`);

  if (inputFile && existsSync(inputFile.absolutePath)) {
    console.log("Using OpenAPI spec from file:", inputFile.absolutePath);
    json = readSpecFromFile(inputFile.absolutePath);
  } else if (inputFile?.isExplicit) {
    console.error(
      `${config.envPathKeys[0]} set but file not found:`,
      inputFile.absolutePath
    );
    process.exit(1);
  } else {
    const sourceUrl = readFirstDefinedEnv(config.envUrlKeys) || config.defaultUrl;
    json = await fetchSpecFromUrl(sourceUrl);
  }

  const { normalized, stats } = normalizeNullabilityForOpenApi3(json);

  mkdirSync(dirname(config.outputPath), { recursive: true });
  writeFileSync(config.outputPath, JSON.stringify(normalized, null, 2), "utf8");
  console.log(
    "Normalized OpenAPI nullability:",
    JSON.stringify(stats),
    "(OpenAPI 3.0 compatibility)"
  );
  console.log("Written:", config.outputPath);
}

async function main() {
  const targets = parseTargetsArg();
  for (const target of targets) {
    await syncSingleTarget(target);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
