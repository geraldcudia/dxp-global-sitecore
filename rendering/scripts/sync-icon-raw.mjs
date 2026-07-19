import fs from "node:fs/promises";
import path from "node:path";

import {
  iconCategories,
  iconSourceRoot,
  rawIconsRoot,
} from "./icon-pipeline.config.mjs";

/**
 * Recursively copies SVG files while preserving category folders.
 * @param {string} sourceDir - Absolute source directory path.
 * @param {string} targetDir - Absolute target directory path.
 * @returns {Promise<number>} Number of copied SVG files.
 */
async function copySvgFiles(sourceDir, targetDir) {
  const entries = await fs.readdir(sourceDir, { withFileTypes: true });
  let copied = 0;

  await fs.mkdir(targetDir, { recursive: true });

  for (const entry of entries) {
    const sourcePath = path.join(sourceDir, entry.name);
    const targetPath = path.join(targetDir, entry.name);

    if (entry.isDirectory()) {
      copied += await copySvgFiles(sourcePath, targetPath);
      continue;
    }

    if (!entry.isFile() || path.extname(entry.name).toLowerCase() !== ".svg") {
      continue;
    }

    await fs.copyFile(sourcePath, targetPath);
    copied += 1;
  }

  return copied;
}

/**
 * Synchronizes raw icon categories from the source icon library into the repo.
 * @returns {Promise<void>}
 */
async function main() {
  await fs.rm(rawIconsRoot, { recursive: true, force: true });
  await fs.mkdir(rawIconsRoot, { recursive: true });

  let totalIcons = 0;

  for (const category of iconCategories) {
    const sourceCategoryDir = path.join(iconSourceRoot, category);
    const targetCategoryDir = path.join(rawIconsRoot, category);

    try {
      const stat = await fs.stat(sourceCategoryDir);
      if (!stat.isDirectory()) {
        throw new Error(`Expected a directory at ${sourceCategoryDir}`);
      }
    } catch (error) {
      throw new Error(
        `Missing icon category "${category}" in ${iconSourceRoot}`,
        { cause: error }
      );
    }

    const copiedCount = await copySvgFiles(sourceCategoryDir, targetCategoryDir);
    totalIcons += copiedCount;
    console.log(`Synced ${copiedCount} icons from ${category}`);
  }

  console.log(`Raw icon sync complete: ${totalIcons} SVG files`);
}

await main();

