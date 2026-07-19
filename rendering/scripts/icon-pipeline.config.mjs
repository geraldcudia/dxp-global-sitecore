import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
export const renderingRoot = path.resolve(scriptDir, "..");
export const iconSourceRoot = process.env.MH_ICON_SOURCE_DIR
  ? path.resolve(process.env.MH_ICON_SOURCE_DIR)
  : path.join(os.homedir(), "Downloads");

export const iconCategories = [
  "generals",
];

export const iconAssetsRoot = path.join(
  renderingRoot,
  "src/mh-web-core/ui-kit/src/assets/icons",
);

export const rawIconsRoot = path.join(iconAssetsRoot, "raw");
export const generatedIconsRoot = path.join(iconAssetsRoot, "generated");
