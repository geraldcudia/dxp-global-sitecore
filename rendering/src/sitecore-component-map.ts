import generatedComponentMap from ".sitecore/component-map";
import generatedClientComponentMap from ".sitecore/component-map.client";

const COMPONENT_ALIASES: ReadonlyArray<readonly [string, string]> = [
  ["Password Create", "MHPasswordCreate"],
  ["Reset Password", "MHPasswordReset"],
];

function withAliases<T>(baseMap: Map<string, T>): Map<string, T> {
  const merged = new Map(baseMap);

  for (const [alias, canonical] of COMPONENT_ALIASES) {
    if (merged.has(alias)) {
      continue;
    }

    const mapped = merged.get(canonical);
    if (!mapped) {
      continue;
    }

    merged.set(alias, mapped);
  }

  return merged;
}

export const componentMap = withAliases(generatedComponentMap);
export const clientComponentMap = withAliases(generatedClientComponentMap);

export default componentMap;

